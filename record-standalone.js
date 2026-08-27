// RCBOT — standalone Mineflayer -> ReplayMod (.mcpr) recorder.
//
// Spawns its OWN bot from .env and records the server session to recordings/*.mcpr
// (ReplayMod format, auto-split into 5-min chunks, crash-safe). Runs completely
// separate from the main BOT project.
//
// Run:  node record-standalone.js   (or: npm run record)
// Optional env: RECORDER_USERNAME (distinct player name), RECORD_SPLIT_MS (chunk length).
// Stop with Ctrl-C; the current chunk is flushed to a final .mcpr.

const { recordStandalone } = require('./recorder')

const { rec } = recordStandalone({ base: `rcbot_${Date.now()}` })
const shutdown = () => { const m = rec.stop(); console.log('[rcbot] stopped', m); process.exit(0) }
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
