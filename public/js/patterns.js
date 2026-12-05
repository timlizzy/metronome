export async function fetchPatterns() {
  const res = await fetch('/api/patterns')
  if (!res.ok) throw new Error('Failed to load patterns')
  return res.json()  // { [name]: { bpm, subdivision, bars, activeBeats } }
}

export async function savePattern(name, { bpm, subdivision, bars, activeBeats }) {
  const res = await fetch(`/api/patterns/${encodeURIComponent(name)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bpm, subdivision, bars, activeBeats: [...activeBeats] }),
  })
  if (!res.ok) throw new Error('Failed to save pattern')
}

export async function deletePattern(name) {
  const res = await fetch(`/api/patterns/${encodeURIComponent(name)}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete pattern')
}
