"""Cut the recorded English lines and original score into the seven First Light masters.

Run from repository root with numpy, scipy, soundfile, ffmpeg and the committed
takes. No synthesizer, network or speech recognition is needed to remix them.
"""
from functools import lru_cache
import json
from pathlib import Path
import re
import subprocess as sp
import sys
import numpy as np
from scipy import signal, ndimage
import soundfile as sf

RATE = 48000
PRINTS = Path(".look/first/renders")
SOURCE = Path("shared/light/music")


def db(x):
    return 10 ** (x / 20)


def stretch(src, scale):
    if abs(scale-1) < .001:
        return src
    # Change tempo once on the stereo master, keeping the instruments in tune.
    fmt = ["-f", "f32le", "-ar", str(RATE), "-ac", "2"]
    data = sp.check_output(["ffmpeg", "-v", "error", *fmt, "-i", "-", "-af",
                            f"atempo={1/scale:.8f}", *fmt, "-"],
                           input=src.astype("<f4").tobytes())
    return np.frombuffer(data, dtype="<f4").reshape(-1, 2)


def read(path):
    data, rate = sf.read(path, dtype="float32", always_2d=True)
    if rate != RATE:
        data = signal.resample_poly(data, RATE, rate, axis=0)
    return data


@lru_cache(maxsize=4)
def audio(name):
    return read(SOURCE / (name + ".mp3"))


def shaped(t, start, end, fade_in=.015, fade_out=.06):
    x = np.clip(np.minimum((t-start)/fade_in, (end-t)/fade_out), 0, 1)
    return .5 - .5*np.cos(x*np.pi)


def frames(sec):
    return round(sec*RATE)


def gain_marks(t, points):
    x, y = zip(*points)
    return db(np.interp(t, x, y))


def srt_time(v):
    m, ms = divmod(round(v*1000), 60000)
    return f"{m//60:02}:{m%60:02}:{ms//1000:02},{ms%1000:03}"


def script(src):
    lines = (src / "words.js").read_text()
    order = json.loads(lines.split("told = ")[-1].split(";")[0])
    timing = json.loads((src/"timing.json").read_text())["en"]
    text = json.loads((src/"spoken.json").read_text())["en"]
    for k in order:
        assert k in text and k in timing, k
        assert json.dumps(text[k]["line"], ensure_ascii=False) in lines, k
        assert len(text[k]["line"].split()) == len(timing[k]), (k, timing[k])
    return order, text, timing


# Gap after each line, accent points in the score and cumulative word
# numbers for phrase boundaries. The shot list also drives the animation.
MOVIES = {
    "first-light": ("dome",
        [.41,.52,.65,.86,.54,.42,1.41,.19,.25,1.30,3.98],
        [[6],[4],[7],[2],[],[6],[],[4,9],[7],[5],[]]),
    "first-key": ("opal",
        [.22,.17,.48,.18,.26,.23,.17,.31,.26,.46,3.85],
        [[4],[6],[],[5,8],[5],[5],[3,9],[5],[3],[4],[]]),
    "first-beacon": ("beacon",
        [.38,.85,.27,.25,.16,.28,.16,.33,1.08,.41,3.64],
        [[],[4],[5],[3],[5],[],[4],[3],[],[4,9],[]]),
    "first-wave": ("tide",
        [.55,.42,.23,.31,.36,.19,.22,.51,3.85],
        [[7],[5],[5,10],[3],[5],[4,7],[4],[7],[7]]),
    "first-horizon": ("ring",
        [.52,.57,.45,.4,.7,1.24,.42,.57,4.0],
        [[5],[3],[5],[7],[4,7],[],[3],[5,10],[4,10]]),
    "first-ascent": ("play",
        [1.01,2.1,1.86,.60,.58,.23,.34,.27,.55,3.85],
        [[9],[],[],[5],[4],[2,6],[6],[4],[4,10],[2]]),
    "first-roof": ("roof",
        [.61,.62,.34,.44,.28,.5,.5,1.25,.84,4.1],
        [[3],[7],[7,13],[5,9],[4,7],[5,10,14],[7],[],[4],[]]),
}
# Long inhalations, room tails and pauses between two phrases, in seconds.
BREATH = {
   "first-roof": {
       "time":[(3.12,3.52)],"home":[.414],"public":[(3.788,4.114)],"block":[.484],
       "judge":[.493],"you":[.408],"send":[(1.979,2.24)],
       "raise":[(2.612,2.994),(5.199,5.641)]},
   "first-ascent": {
       "thrower":[.373],"escape":[(.913,1.20)],"learn":[.462,(3.738,4.11)],
       "world":[(1.196,1.477)],"turn":[(.859,1.181)],"pick":[.455],"create":[(1.548,1.944)]},
   "first-horizon": {
       "gear":[.36,(3.66,3.96)],"drift":[.375],"work":[.443],"deal":[],
       "later":[(4.034,4.46)],"value":[(3.88,4.025)],"give":[.364,(1.981,2.218)]},
   "first-wave": {
       "free":[(2.58,2.911)],"clock":[(1.41,1.665)],"issue":[.428,(3.59,3.983)],
       "draft":[.54,(1.98,2.258)],"words":[.54,(2.445,2.731)],
       "split":[.438,(3.81,4.056)],"offer":[.41,(3.13,3.559)],
       "seat":[.44,(2.377,2.649)]},
   "first-beacon": {
       "only":[.405,(2.68,3.10)],"host":[(3.817,4.05)],"night":[(3.06,3.24)],"find":[.51,(2.645,2.964)],"copy":[.56],"echo":[.45],
       "relay":[(3.86,4.14)],"canvas":[(2.715,3.19)],"dawn":[(4.36,4.72)]},
   "first-light": {
       "saturn":[.48], "roof":[.58], "ask":[.47,(4.28,4.78)],
       "family":[.446], "society":[.51], "nostr":[.573],
       "home":[(2.58,2.875),(5.05,5.55)],
   },
   "first-key": {"twins":[(3.76,4.03)],"which":[.578],"seal":[.37],"close":[.55],
                 "name":[(3.35,3.713),(6.71,6.99)],"choose":[(1.69,2.14)],
                 "key":[(2.31,2.68)]},
}
# Mark the actual voice onset when the recording includes a quiet lead-in.
LEAD = {
   "first-roof": dict(six=.523,home=.411,block=.465,judge=.451,you=.398,far=.341),
   "first-ascent": dict(thrower=.359,learn=.429,pick=.438),
   "first-horizon": dict(gear=.315,drift=.38,work=.415,deal=.0,give=.31),
   "first-wave": dict(issue=.405,draft=.515,words=.493,split=.406,offer=.39,seat=.444),
   "first-beacon": dict(only=.48,find=.49,route=.42,copy=.53,night=.35,echo=.46),
   "first-light": dict(saturn=.49,roof=.55,ask=.46,family=.43,society=.49,
                       nostr=.56,home=.265),
   "first-key": dict(which=.59,opal=.36,seal=.36,close=.54),
}
TAIL = {
   "first-roof": dict(time=.334),

   "first-ascent": dict(escape=.084,learn=.288,world=.042),

   "first-horizon": dict(gear=.201,later=.349),

   "first-wave": dict(words=.11),

   "first-beacon": dict(host=.275,relay=.218,canvas=.402,night=.209,dawn=.305),
   "first-light": dict(ask=.44,home=.5),"first-key":dict(twins=.22,name=.214)}


def edit(name):
    song, gaps, boundaries = MOVIES[name]
    src = Path("src") / name
    order, spoken, timing = script(src)
    assert len(order) == len(gaps) == len(boundaries)
    cuts, cc, voice = [], [], {}
    at = 0
    for i, key in enumerate(order):
        take = read(src / "public/voice/en" / (key+".mp3")).mean(axis=1)
        n = len(take)
        clock = np.arange(n) / RATE
        take *= shaped(clock, 0, n/RATE, .01, .012)
        for seg in BREATH.get(name,{}).get(key,[]):
            a, b = (0, seg) if isinstance(seg,float) else seg
            take *= db(-24.5*shaped(clock, a, b, .022, .032))
        lead = LEAD.get(name,{}).get(key,0)
        trim = TAIL.get(name,{}).get(key,0)
        pre = .27 if i==0 else .10
        on = max(0, round(at + pre - lead,3))
        first = on+lead
        off = round(on + n/RATE - trim,3)
        until = round(off + gaps[i],3)
        starts = [round(on+t/100,3) for t in timing[key]]
        starts[0] = round(first,3)
        voice[on] = take
        line = spoken[key]["line"].split()
        ends = [0, *boundaries[i],len(line)]
        for a,b in zip(ends,ends[1:]):
            assert a<b and b<=len(line),key
            s = max(at, starts[a]-.055)
            e = min(until-.018,off+.48) if b == len(line) else starts[b]-.078
            phrase = " ".join(line[a:b])
            cc.append(dict(start=round(s,3),end=round(e,3),text=phrase))
        cuts.append(dict(key=key,at=at,first=round(first,3),off=off,until=until,words=starts))
        at = until
    duration = np.ceil(at*24)/24
    for i,cap in enumerate(cc):
        # A rare fast or misaligned word is easier to read with its neighbour.
        if i and cap["end"]-cap["start"]<.85:
            cap["start"] = max(cc[i-1]["start"]+.9,cap["end"]-.85)
            cc[i-1]["end"] = min(cc[i-1]["end"],cap["start"]-.015)
        cap["start"] = round(cap["start"],3)
        cap["end"] = round(cap["end"],3)
    return dict(duration=round(duration,6),shots=cuts,captions=cc), voice, song


def mix(name):
    score, takes, song = edit(name)
    length = score["duration"]
    print(name,length, " ".join(f"{row['key']} {row['at']:.2f}" for row in score["shots"]),flush=True)
    for cue in score["captions"]:
        if cue["end"]-cue["start"] < .77 or len(cue["text"]) > 49:
            print("  check", round(cue["end"]-cue["start"],2),cue["text"])
    if "--dry" in sys.argv:
        return
    n = frames(length)
    t = np.arange(n,dtype='float32')/RATE
    voice = np.zeros(n,dtype='float32')
    for s,take in takes.items():
        a = frames(s)
        voice[a:a+len(take)] += take
    # The dialogue controls just the middle of the orchestration. Let bass
    # and room bloom through the gaps without breathing between syllables.
    speaking = np.zeros_like(voice)
    cues = {q["key"]:q for q in score["shots"]}
    for q in cues.values():
        u,v=q["first"],q["off"]
        a,b=max(0,frames(u-.36)),min(n,frames(v+.53))
        speaking[a:b] = np.maximum(speaking[a:b],shaped(t[a:b],u-.36,v+.53,.33,.50))
    master = np.zeros((n,2),dtype="float32")
    fx = np.zeros_like(master)
    def insert(title, offset, start, end, level, target=fx, fades=(.018,.085), scale=1, pan=0):
        raw = audio(title)[frames(start):frames(end)]
        raw = stretch(raw,scale)
        a = frames(offset)
        b = a+len(raw)
        lo,hi=max(a,0),min(b,n)
        if hi<=lo:
            return
        slice_t=t[lo:hi]
        vol=shaped(slice_t,a/RATE,b/RATE,*fades)
        vol *= gain_marks(slice_t,level) if isinstance(level,list) else db(level)
        target[lo:hi] += raw[lo-a:hi-a]*vol[:,None]*np.sqrt([1-pan,1+pan])
    def at(key,word=0):
        return cues[key]["words"][word]
    def click(u,level=11,pan=0):
        insert("tools",u-.125,.16,1.11,level,pan=pan)
    def gears(u,level=5):
        insert("tools",u-.32,10.02,12.42,level)
    def whoosh(u,level=-3):
        insert("tools",u-.54,29.03,31.89,level)
    def window(u,level=19):
        insert("shore",u-1.6,15,24.21,level,fades=(1,1.8))
    def glass(u,level=-10):
        insert("tools",u,4.06,9.97,level,fades=(.4,.74))
    def door(u,level=-4):
        insert("tools",u,14.18,19.74,level,fades=(.14,.36))

    if song == "dome":
        # The brass arrives between “Nostr” and “An open way…”.
        insert(song,0,0,48,[(0,11.3),(8,9),(14,11.8),(28,9),(30.9,5),(31.24,-3),
                            (32,-3.6),(35,-4.2),(38,1),(41,5),(45,12)],master)
        glass(.08,-11)
        door(at("roof",3)-.14,-5)
        whoosh(at("family",1),-2)
        window(at("society")-1.6,12)
        gears(at("economy")-.13,12)
        click(at("learn"),9)
        whoosh(at("nostr",3)+.51,-4)
        click(at("home",7),10,.42)
        insert("tools",at("pay")-.05,24.78,26.86,8)
        insert("dome",at("open")+1,39.86,45.55,9.5,master,fades=(.56,1.3))
        insert("shore",at("open")-1,27,34,25,fades=(1,2))
    if song == "opal":
        insert(song,0,0,49,[(0,9),(15,7),(32,8),(36,4),(40,1.2),(46,2)],master,scale=1.062)
        click(.12,17,-.76)
        click(at("twins",2),17,.76)
        glass(at("key")+.34,-10)
        whoosh(at("opal")-.08,-1.7)
        click(at("choose",3),13)
        glass(at("seal")-.53,-14)
        click(at("close",5),14,.25)
        click(at("check",2),13,-.25)
        door(at("yes")-1.05,-6)
    if song == "beacon":
        insert(song,0,0,49,[(0,11),(8,17),(10.97,12),(32,10),(40,9),(47,11)],
               master,scale=length/49)
        window(-1.6,18)
        glass(at("host"),-13)
        click(at("find"),15)
        click(at("canvas"),13,-.34)
        click(at("route"),13,-.48)
        click(at("route",4),13,.4)
        whoosh(at("copy",6),-1)
        click(at("night",-1),12)
        window(at("dawn")-.7,19)
    if song == "tide":
        insert(song,0,0,49,[(0,17),(17,16),(30,14),(33,9),(35,5),(38,3),
                           (41,.2),(44,.3),(48,1.4)],master,scale=length/49)
        for k in range(9):
            click(.09+.46*k,9-(k%2)*2,np.sin(k*2)*.6)
        insert("tools",1.77,24.1,26.79,7)
        window(at("issue")-.4,18)
        whoosh(at("issue"),-.4)
        click(at("draft",3),12)
        click(at("words",3),13)
        click(at("split",4),12,-.52)
        click(at("split",7),12,.5)
        click(at("offer",7),14)
        door(at("seat")-.4,-8)
    if song == "ring":
        insert(song,0,0,52,[(0,17),(3.8,12),(22,9),(31,6),(36,4),(38,7),
                            (42,4),(45,2),(49,1.25)],master,scale=(length-.23)/52)
        insert("tools",-.49,24.61,26.5,13)
        gears(at("gear",3),17)
        door(at("drift")-.34,-9)
        whoosh(at("work",-1),-3)
        click(at("fund",2),14)
        click(at("fund",7),14)
        insert("tools",at("deal",7)-.21,24.71,26.96,12)
        glass(at("build")-.5,-7)
        click(at("value",2),13)
        whoosh(at("value",-1),-1.2)
    if song == "play":
        insert(song,0,0,48.84,[(0,7),(12,7),(20,4),(27,3),(37,5),(42,8),(47,3)],
               master,fades=(.012,2.1),scale=(length-.48)/48.84)
        click(at("thrower",5),12)
        gears(at("drop")+.46,11)
        whoosh(at("escape")-.43,-2.25)
        glass(at("hold")-.28,-9)
        whoosh(at("world")+.43,-3.1)
        click(at("pick",3),10)
        click(at("share",5),13)
        click(at("create",8),13)
        glass(at("turn")-.43,-12)
    if song == "roof":
        insert(song,0,0,53.97,[(0,36),(9,36),(11.9,32),(17,30),(25,27),
                                (35,31),(37,25),(41,22)],master,fades=(.035,4.7),scale=length/54)
        hit=at("you")+.79
        insert("dome",hit-5.3,26,47,[(hit-5.32,-5),(hit-1,5),(hit-.15,1),
                                       (hit+.1,-3.9),(hit+2,-4),(hit+6,1),(hit+10,5)],
               master,fades=(3,2.4))
        glass(.31,-11)
        door(at("six")-.32,-3.3)
        gears(at("raise",10),12)
        whoosh(at("home",2),-4.1)
        click(at("public",6),11)
        insert("tools",at("block")+.55,24,27.53,7)
        click(at("block",12),14)
        glass(hit-.54,-8)
        window(at("far")-1.8,15)

    def filt(x,cut,mode):
        return signal.sosfilt(signal.butter(2,cut,mode,fs=RATE,output="sos"),x,axis=0).astype("float32")
    bed=filt(master,35,"highpass")
    band=filt(bed,[430,4800],"bandpass")
    bed = (bed - band*(.32*speaking[:,None])) * db(-6.5*speaking[:,None])
    result = bed + filt(fx,51,"highpass")*db(-3*speaking[:,None]) + voice[:,None]*db(-1.4)
    result *= shaped(t,0,length,.016,.78)[:,None]
    def lu(x):
        r=sp.run(["ffmpeg","-hide_banner","-f","f32le","-ar",str(RATE),"-ac","2","-i","-",
                  "-af","ebur128=peak=true","-f","null","-"],input=x.astype("<f4").tobytes(),
                  check=True,stderr=sp.PIPE)
        return float(re.findall(r" I:\s*(-?[\d.]+) LUFS",r.stderr.decode())[-1])
    # Look ahead at linked stereo peaks. Relax the limiter over 85 ms.
    for _ in range(2):
        result *= db(-15.6-lu(result))
        peak = ndimage.maximum_filter1d(np.abs(result).max(axis=1),frames(.014),origin=-frames(.004))
        limit = np.minimum(1,db(-1.95)/np.maximum(.00001,peak))
        slow = ndimage.uniform_filter1d(ndimage.minimum_filter1d(limit,frames(.077),
                  origin=frames(.031)),frames(.006))
        result *= np.minimum(limit,slow)[:,None]
    print("  loudness",lu(result),"LUFS, peak",round(float(20*np.log10(abs(result).max())),2),"dBFS",flush=True)
    assert np.isfinite(result).all() and np.max(np.abs(result))<.88
    src = Path("src")/name
    PRINTS.mkdir(parents=True,exist_ok=True)
    wav = PRINTS / (name+".wav")
    sf.write(wav,result,RATE,subtype="PCM_24")
    sp.check_call(["ffmpeg","-y","-v","error","-i",str(wav),"-map_metadata","-1",
                   "-b:a","224k",str(src/"mix.mp3")])
    (src/"score.json").write_text(json.dumps(score,ensure_ascii=False,indent=2)+"\n")
    (PRINTS/(name+".srt")).write_text("".join(
        f"{i+1}\n{srt_time(cue['start'])} --> {srt_time(cue['end'])}\n{cue['text']}\n\n"
        for i,cue in enumerate(score["captions"])))


if __name__=="__main__":
    for film in [x for x in sys.argv[1:] if x!="--dry"] or MOVIES:
        mix(film)
