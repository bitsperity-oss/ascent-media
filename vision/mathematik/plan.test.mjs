import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readWorkJson } from '@bitsperity/ascent-work'
import { load, validate, catalog, queue } from './plan.mjs'

const source = load()

test('Jahreslisten und Themen verweisen in beiden Ansichten auf dieselben Werke', () => {
  const { annual, topics, bridges, works } = catalog(source)
  const ids = new Set(works.map(w => w.name))
  const flat = [...annual, ...bridges].flatMap(a => a.works)
  assert.equal(flat.length, ids.size)
  assert.deepEqual(new Set(flat), ids)
  for (const year of annual) {
    assert.equal(year.topics.length, 12)
    assert.deepEqual(year.works, year.topics.flatMap(id => topics.find(t => t.id === id).works))
  }
  assert.deepEqual(queue(source).filter(j => j.format).map(j => j.id).sort(), flat.sort())
})

test('alle Katalogfragmente passen ergänzt um Testdaten ins Ascent-Schema', () => {
  const { works } = catalog(source)
  const expected = [...source.bridges, ...source.years.flatMap(y => y.topics)].flatMap(t => t.works)
  assert.deepEqual(works.map(w => w.name), expected.map(w => w.id))
  for (const work of works) {
    const result = readWorkJson(JSON.stringify({
      ...work, summary: 'Test', description: 'Test', languages: ['de'],
      preview: 'test.webp', devices: ['phone', 'desktop'], license: 'Test'
    }))
    assert.deepEqual(result.place.slice(0, 2), ['Science', 'Mathematics'])
    assert.equal(result.duration, Math.round(work.minutes * 60))
    assert.ok(!JSON.stringify(work).includes('"solution"'))
  }
})

test('abgenommene Themen und Jahre haben für jedes Werk einen Prüfbeleg', () => {
  const { completed } = source.status
  for (const year of source.years) {
    if (completed['jahr-' + year.grade]) {
      for (const t of year.topics) assert.ok(completed['review-' + t.id], t.id)
    }
  }
  for (const t of [...source.bridges, ...source.years.flatMap(y => y.topics)]) {
    if (completed['review-' + t.id]) {
      for (const w of t.works) assert.ok(completed[w.id], w.id)
    }
  }
})

test('Wiedereinstieg beginnt mit der Bibliothek und dann dem Piloten', () => {
  const p = structuredClone(source)
  p.status = { completed: {}, resume: null }
  assert.equal(validate(p).next, 'basis')
  p.status.completed.basis = 'Testbeleg'
  p.status.resume = { id: 'm07f01', note: 'Tastatur prüfen' }
  assert.equal(validate(p).next, 'm07f01')
  p.status.completed.m07f01 = 'Testbeleg'
  assert.throws(() => validate(p), /Wiedereinstieg/)
  p.status.resume = null
  assert.equal(validate(p).next, 'm07f02')
})

const broken = [
  ['Singular im Fachpfad', p => p.root[1] = 'Mathematic'],
  ['Vorgriff', (p,t) => t.requires.push('8B')],
  ['Werk doppelt', (p,t) => t.works[1].id = t.works[0].id],
  ['freies Spiel nach Einstieg', (p,t) => t.works[2].format = 'S'],
  ['fehlender Test', (p,t) => t.works.find(w => w.format === 'P').format = 'D'],
  ['fehlende Lösung', (p,t) => delete t.works.find(w => w.format === 'P').solution],
  ['fehlender Rückgriff', (p,t) => delete t.recall.solution],
  ['verwaistes Fach', (p,t) => t.works[0].field = 'falsch'],
  ['doppelte Plannummer', p => p.standards.prompts.push(p.standards.prompts[0])],
  ['fehlende Plannummer', p => p.standards.prompts.pop()]
]
for (const [label, change] of broken) {
  test('Planprüfung erkennt ' + label, () => {
    const p = structuredClone(source)
    change(p, p.years[0].topics[0])
    assert.throws(() => validate(p))
  })
}
