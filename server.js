import express from 'express'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { readFileSync, writeFileSync, existsSync } from 'fs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const app = express()
const PATTERNS_FILE = join(__dirname, 'patterns.json')

function loadPatterns() {
  if (!existsSync(PATTERNS_FILE)) return {}
  try { return JSON.parse(readFileSync(PATTERNS_FILE, 'utf8')) } catch { return {} }
}

function savePatterns(patterns) {
  writeFileSync(PATTERNS_FILE, JSON.stringify(patterns, null, 2), 'utf8')
}

app.use(express.static(join(__dirname, 'public')))
app.use(express.json())

app.get('/api/patterns', (_req, res) => {
  res.json(loadPatterns())
})

app.put('/api/patterns/:name', (req, res) => {
  const name = req.params.name.trim()
  if (!name) return res.status(400).json({ error: 'Name required' })
  const { bpm, subdivision, bars, activeBeats } = req.body
  if (!bpm || !subdivision || !bars || !Array.isArray(activeBeats)) {
    return res.status(400).json({ error: 'Invalid pattern data' })
  }
  const patterns = loadPatterns()
  patterns[name] = { bpm, subdivision, bars, activeBeats }
  savePatterns(patterns)
  res.json({ ok: true })
})

app.delete('/api/patterns/:name', (req, res) => {
  const name = req.params.name
  const patterns = loadPatterns()
  if (!patterns[name]) return res.status(404).json({ error: 'Not found' })
  delete patterns[name]
  savePatterns(patterns)
  res.json({ ok: true })
})

app.listen(3000, () => {
  console.log('Metronome running at http://localhost:3000')
})
