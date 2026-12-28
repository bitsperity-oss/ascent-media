import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const file = path => new URL(path, import.meta.url)
const read = path => readFileSync(file(path), 'utf8')
const json = path => JSON.parse(read(path + '.json'))
const two = n => String(n).padStart(2, '0')
const nonempty = s => typeof s === 'string' && s.trim() !== '' && s !== '@'

export function load() {
  const { grades, ...meta } = json('index')
  return {
    ...meta, fields: json('faecher'), years: grades.map(g => json('jahre/' + two(g))),
    standards: json('aufgaben'), status: json('fortschritt')
  }
}

export function catalog(plan) {
  const { years, bridges, formats, fields, root } = plan
  const topics = [...bridges, ...years.flatMap(y => y.topics)]
  const lists = topics.map(t => ({ id: t.id, title: t.title, works: t.works.map(w => w.id) }))
  const annual = years.map(y => ({
    grade: y.grade, topics: y.topics.map(t => t.id), works: y.topics.flatMap(t => t.works.map(w => w.id))
  }))
  const works = topics.flatMap(t => t.works.map(w => {
    const field = fields[w.field]
    return {
      name: w.id, title: { de: w.title }, kind: formats[w.format].kind,
      place: [...root, ...field.path], tags: ['msc2020-' + field.msc.toLowerCase()],
      minutes: w.seconds / 60
    }
  }))
  return { annual, topics: lists.filter(t => !t.id.startsWith('V')), bridges: lists.filter(t => t.id.startsWith('V')), works }
}

// The production order can change without altering the learning order or renumbering a work.
export function queue(plan) {
  const jobs = []
  const step = (id, task, reference) => jobs.push({ id, task, reference })
  step('basis', 'Eine wiederverwendbare Bühne mit Kieselmodell, Größenwechsel und Tastaturprobe bauen.', 'Bibliothek.md · Paket 1')
  const add = t => {
    for (const w of t.works) {
      const field = plan.fields[w.field]
      jobs.push({
        ...w, topic: t.id, requires: t.requires, scope: t.scope,
        contract: plan.formats[w.format].contract, place: [...plan.root, ...field.path], msc: field.msc,
        reference: t.id === '7F' ? 'Pilot-7F.md' : t.id.startsWith('6') ? 'Klasse-6.md' : 'Bibliothek.md'
      })
    }
    jobs.push({
      id: 'review-' + t.id, task: 'Reihenfolge, Hilfen, Rückkehr und unabhängige Lernprobe für ' + t.id + ' prüfen.',
      reference: 'README.md · Abnahme', recall: t.recall,
      standards: plan.standards.prompts.filter(p => p.topics.includes(t.id))
    })
  }
  add(plan.years.find(y => y.grade === 7).topics.find(t => t.id === '7F'))
  plan.bridges.forEach(add)
  for (const y of plan.years) {
    y.topics.filter(t => t.id !== '7F').forEach(add)
    step('jahr-' + y.grade, 'Flache Liste, Themenwechsel, Vorwissen und Jahresblick prüfen. ' + y.proof, 'README.md · Abnahme')
  }
  return jobs
}

export function validate(plan) {
  assert.deepEqual(plan.root, ['Science', 'Mathematics'])
  assert.deepEqual(plan.years.map(y => y.grade), [6, 7, 8, 9, 10, 11, 12, 13])
  assert.deepEqual(plan.bridges.map(b => b.id), Array.from('123456789', i => 'V' + i))
  const ids = new Set(), titles = new Set(), seen = new Set()
  for (const y of plan.years) {
    assert.deepEqual(y.topics.map(t => t.id), Array.from('ABCDEFGHIJKL', c => y.grade + c))
    assert.ok([y.question, y.entry, y.proof, y.intro, y.zoom].every(nonempty), String(y.grade))
  }
  const topics = [...plan.bridges, ...plan.years.flatMap(y => y.topics)]
  for (const t of topics) {
    assert.ok(nonempty(t.title) && nonempty(t.scope), t.id)
    for (const prev of t.requires) assert.ok(seen.has(prev), t.id + ' benötigt ' + prev)
    seen.add(t.id)
    const bridge = t.id.startsWith('V')
    const seq = t.works.map(w => w.format)
    if (bridge) assert.deepEqual(seq, ['V'])
    else {
      assert.ok([t.recall?.task, t.recall?.solution, t.recall?.hint].every(nonempty), t.id + ' Rückgriff')
      assert.ok(seq.includes('E') && !seq.includes('V') && !seq.slice(1).includes('S'), t.id + ' Formatfolge')
      assert.equal(seq.filter(f => f === 'P').length, 1, t.id)
      assert.ok(seq.indexOf('P') >= Math.floor(seq.length * 2 / 3), t.id + ' Kurztest')
    }
    for (const w of t.works) {
      const stem = bridge ? 'mv' + two(t.id.slice(1)) : 'm' + two(t.id.slice(0,-1)) + t.id.at(-1).toLowerCase()
      assert.ok(bridge ? w.id === stem : new RegExp('^' + stem + '[0-9]{2}$').test(w.id), w.id)
      assert.ok(!ids.has(w.id) && !titles.has(w.title), 'Doppeltes Werk ' + w.id)
      ids.add(w.id)
      titles.add(w.title)
      assert.ok([w.title, w.brief, plan.formats[w.format]?.contract].every(nonempty), w.id)
      assert.ok(Number.isInteger(w.seconds) && w.seconds > 0 && w.title.length <= 80, w.id)
      const f = plan.fields[w.field]
      assert.ok(f && /^97[EFGHIKMN]\d\d$/.test(f.msc), w.id + ' MSC')
      assert.ok(f.path.length >= 1 && f.path.length <= 4 && f.path.every(p => nonempty(p) && p.length <= 64 && !/klasse|grade \d/i.test(p)), w.id + ' Fachpfad')
      if (['P','V'].includes(w.format)) assert.ok([w.solution, w.hint].every(nonempty), w.id + ' Hilfe')
      if (bridge) assert.ok([w.remedy, w.retry, w.check].every(nonempty), w.id + ' Rückweg')
    }
  }
  const { prompts, counts } = plan.standards
  const covered = new Set()
  for (const p of prompts) {
    assert.ok(nonempty(p.task) && p.topics.length && p.topics.every(t => seen.has(t)), p.section)
    const [start, end = start] = p.numbers.split('-').map(Number)
    assert.ok(start >= 1 && end >= start && end <= counts[p.section], p.section)
    for (let n = start; n <= end; n++) {
      const key = p.section + '/' + n
      assert.ok(!covered.has(key), key)
      covered.add(key)
    }
  }
  assert.equal(covered.size, 401)
  assert.equal(covered.size, Object.values(counts).reduce((a,b) => a+b, 0))
  const jobs = queue(plan)
  const { completed, resume } = plan.status
  const keys = new Set(jobs.map(j => j.id))
  assert.equal(keys.size, jobs.length)
  for (const [id, proof] of Object.entries(completed)) {
    assert.ok(keys.has(id) && nonempty(proof), 'Abnahmebeleg ' + id)
  }
  const next = jobs.find(j => !Object.hasOwn(completed, j.id))
  if (resume !== null) assert.ok(resume.id === next?.id && nonempty(resume.note), 'Wiedereinstieg')
  return { works: ids.size, topics: topics.length - plan.bridges.length, requirements: covered.size, jobs: jobs.length, next: next?.id ?? null }
}

// Count accepted works separately from plans. Fixed screen time and
// estimated active time have different meanings and stay in separate sums.
export function overview(plan) {
  function count(topics) {
    const works = topics.flatMap(t => t.works)
    const films = works.filter(w => plan.formats[w.format].kind === 'film')
    const seconds = list => list.reduce((sum, w) => sum + w.seconds, 0)
    const fixed = seconds(films)
    return {
      planned: works.length, playable: works.filter(w => Object.hasOwn(plan.status.completed, w.id)).length,
      films: films.length, interactive: works.length - films.length,
      filmSeconds: fixed, estimatedActiveSeconds: seconds(works) - fixed,
      prerequisites: topics.reduce((sum, t) => sum + t.requires.length, 0),
      reviewed: topics.filter(t => Object.hasOwn(plan.status.completed, 'review-' + t.id)).map(t => t.id)
    }
  }
  const years = plan.years.map(y => ({ grade: y.grade, ...count(y.topics) }))
  const all = [...plan.bridges, ...plan.years.flatMap(y => y.topics)]
  const formats = Object.fromEntries(Object.keys(plan.formats).map(key =>
    [key, all.flatMap(t => t.works).filter(w => w.format === key).length]))
  return { years, bridges: count(plan.bridges), total: count(all), formats }
}

function atlas(plan) {
  const data = JSON.stringify(plan).replaceAll('<', '\\u003c')
  return read('atlas.template.html').replace('<!--PLAN-->', () => data)
}

function main(action) {
  const plan = load()
  const summary = validate(plan)
  if (action === 'render') writeFileSync(file('Atlas.html'), atlas(plan))
  if (action === 'check' || action === 'render') {
    assert.ok(read('Atlas.html') === atlas(plan), 'Atlas veraltet. Bitte plan.mjs render ausführen.')
    return summary
  }
  if (action === 'overview') return overview(plan)
  if (action === 'export') return catalog(plan)
  if (action === 'next') return { job: queue(plan).find(j => j.id === summary.next) ?? null, resume: plan.status.resume }
  if (action === 'queue') return queue(plan).filter(j => !Object.hasOwn(plan.status.completed, j.id))
  throw Error('Erwartet check, render, overview, export, queue oder next')
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(main(process.argv[2] ?? 'check'), null, 2))
}
