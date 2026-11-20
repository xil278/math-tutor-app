// Minimal session event log, persisted in this browser's localStorage so it
// survives a page refresh. Every entry carries participantId + ISO timestamp.
// The planned "Download log" button (EndScreen, Step 4) can export getLog().

const STORAGE_KEY = 'mathTutorLog'

export function getLog() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

export function logEvent(participantId, type, data = {}) {
  const entry = { participantId, type, timestamp: new Date().toISOString(), ...data }
  try {
    const log = getLog()
    log.push(entry)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(log))
  } catch (err) {
    console.error('Failed to save log entry', err, entry)
  }
  return entry
}
