// Run from the project root: node --test functional-checks.mjs
// Tests use fake journal storage and audio buffers, never real visitor data or audio output.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { readJournal, writeJournal, buildEntry, filterAndSortEntries, todayDate, JOURNAL_STORAGE_KEY } from './src/utils/journalStorage.js'
import { createNoiseBuffer } from './src/utils/noiseGenerator.js'
import { toolDetails } from './src/data/toolDetails.js'
import { learnArticles } from './src/data/learnArticles.js'
import { supportResources, supportCategories } from './src/data/supportResources.js'

const blank = { title: '', date: '', situation: '', intensity: null, feelings: '', reflection: '', helpful: '' }
const fixture = (overrides = {}) => buildEntry({ ...blank, ...overrides })

function withStorage(storage, fn) {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true })
  try { return fn() } finally {
    if (original) Object.defineProperty(globalThis, 'localStorage', original)
    else delete globalThis.localStorage
  }
}

test('Blank journal entry receives defaults and optional fields remain optional', () => {
  const entry = fixture()
  assert.equal(entry.title, 'Untitled entry')
  assert.equal(entry.date, todayDate())
  assert.equal(entry.intensity, null)
  assert.ok(entry.id)
  assert.notEqual(entry.id, fixture().id)
})

test('Editing retains identity and creation date, and trims text', () => {
  const entry = fixture({ title: 'Original' })
  const edited = buildEntry({ ...blank, title: '  Updated  ', situation: '  Library  ', intensity: 4 }, entry)
  assert.equal(edited.id, entry.id)
  assert.equal(edited.createdAt, entry.createdAt)
  assert.equal(edited.title, 'Updated')
  assert.equal(edited.situation, 'Library')
  assert.equal(edited.intensity, 4)
})

test('Journal storage round trip and empty storage', () => {
  const store = new Map()
  withStorage({ getItem: key => store.get(key) ?? null, setItem: (key, value) => store.set(key, value) }, () => {
    assert.deepEqual(readJournal(), { entries: [], error: '' })
    const entries = [fixture({ title: 'Test only', intensity: 3 })]
    writeJournal(entries)
    assert.deepEqual(readJournal(), { entries, error: '' })
    assert.ok(store.has(JOURNAL_STORAGE_KEY))
  })
})

test('Malformed journal data is reported and not overwritten', () => {
  for (const raw of ['{broken', '{}', '[null]', '[{"id":"bad"}]']) {
    withStorage({ getItem: () => raw, setItem: () => assert.fail('Unexpected write') }, () => {
      assert.ok(readJournal().error)
      assert.deepEqual(readJournal().entries, [])
    })
  }
})

test('Storage access and write failures are handled by utility contracts', () => {
  withStorage({ getItem: () => { throw new Error('Blocked') }, setItem: () => { throw new Error('Quota exceeded') } }, () => {
    assert.ok(readJournal().error)
    assert.throws(() => writeJournal([fixture()]), /Quota exceeded/)
  })
})

test('Journal filtering and sorting, including unrated entries', () => {
  const a = fixture({ title: 'A', date: '2026-11-25', situation: 'Library', intensity: 5 })
  const b = fixture({ title: 'B', date: '2026-11-26', situation: 'library', intensity: 1 })
  const c = fixture({ title: 'C', date: '2026-11-27', situation: 'Home' })
  const entries = [a,b,c]
  const titles = (filter, value, sort) => filterAndSortEntries(entries, filter, value, sort).map(e => e.title)
  assert.deepEqual(titles('all','','newest'), ['C','B','A'])
  assert.deepEqual(titles('all','','oldest'), ['A','B','C'])
  assert.deepEqual(titles('all','','highest'), ['A','B','C'])
  assert.deepEqual(titles('all','','lowest'), ['B','A','C'])
  assert.deepEqual(titles('situation','LIBRARY','newest'), ['B','A'])
  assert.deepEqual(titles('date','2026-11-25','newest'), ['A'])
  assert.deepEqual(titles('intensity','unrated','newest'), ['C'])
  assert.deepEqual(titles('intensity','5','newest'), ['A'])
  assert.deepEqual(titles('date','2026-11-01','newest'), [])
  assert.deepEqual(entries.map(e=>e.title), ['A','B','C'])
})

for (const type of ['white','pink','brown']) {
  test(`${type} noise: eight-second, finite, normalized mono buffers at 44.1 and 48 kHz`, () => {
    for (const sampleRate of [44100,48000]) {
      const context = { sampleRate, createBuffer(channels, length, rate) {
        assert.equal(channels,1); assert.equal(rate,sampleRate)
        const samples = new Float32Array(length)
        return { getChannelData: channel => { assert.equal(channel,0); return samples } }
      } }
      const data = createNoiseBuffer(context,type).getChannelData(0)
      assert.equal(data.length,sampleRate*8)
      let peak=0
      for (const value of data) { if (!Number.isFinite(value)) assert.fail('Non-finite audio sample'); peak=Math.max(peak,Math.abs(value)) }
      assert.ok(peak > 0.79 && peak < 0.801, `Peak: ${peak}`)
    }
  })
}

test('All 13 tool images exist and have alternative text', () => {
  const images = Object.values(toolDetails).flatMap(tool => tool.types.map(type => type.image))
  assert.equal(images.length,13)
  assert.equal(new Set(images.map(image => image.src)).size,13)
  for (const image of images) {
    assert.ok(image.alt.trim())
    assert.ok(existsSync(new URL(`./public${image.src}`,import.meta.url)), image.src)
  }
})

test('Support resource IDs and categories are consistent', () => {
  assert.equal(supportResources.length,12)
  assert.equal(new Set(supportResources.map(resource=>resource.id)).size,12)
  for (const category of supportCategories.slice(1)) assert.equal(supportResources.filter(r=>r.category===category).length,2)
})

test('Four Learn articles have unique route and section IDs', () => {
  assert.equal(learnArticles.length,4)
  assert.equal(new Set(learnArticles.map(article=>article.id)).size,4)
  for (const article of learnArticles) {
    assert.ok(article.sections.length > 0)
    assert.equal(new Set(article.sections.map(section=>section.id)).size,article.sections.length)
  }
})
