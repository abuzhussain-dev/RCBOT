# RCBOT — standalone ReplayMod recorder

Records a Minecraft session from a **separate** Mineflayer bot and writes
[ReplayMod](https://www.replaymod.com/) `.mcpr` files you can watch in-game or
in the ReplayMod viewer.

This is intentionally decoupled from the main BOT project: it runs as its own
process/bot, so it never touches BOT's code.

## Setup

```bash
npm install
cp .env.example .env   # then fill in your server + account
```

## Run

```bash
npm run record          # or: node record-standalone.js
```

- Output: `recordings/rcbot_<ts>_partNNN.mcpr` (one file per 5-min chunk).
- Stop with `Ctrl-C`; the in-progress chunk is flushed to a final `.mcpr`.
- A crashed run leaves a `.recording.tmcpr` temp file; the next start
  **recovers** it into a valid `.mcpr` so nothing is lost.

## Env vars (`.env`)

| Var | Meaning | Default |
|-----|---------|---------|
| `SERVER_HOST` | Server IP/host | — (required) |
| `SERVER_PORT` | Server port | `25565` |
| `BOT_USERNAME` | Account username (display only for MS auth) | — (required) |
| `BOT_AUTH` | `microsoft` / `mojang` / `offline` | `microsoft` |
| `BOT_VERSION` | MC version to connect as | `1.21.11` |
| `RECORDER_USERNAME` | Distinct player name for the recorder bot | `BOT_USERNAME` |
| `RECORD_SPLIT_MS` | Chunk length in ms | `300000` (5 min) |

## ReplayMod compatibility

- `metaData.json` is written with `fileFormatVersion: 14` (current ReplayMod).
- If your ReplayMod rejects a file, lower `buildMetadata`'s `fileFormatVersion`
  in `recorder.js` to match your installed ReplayMod and re-record.

## Self-test

```bash
npm run selftest       # no server needed; verifies the .mcpr writer
```

## Notes

- **Cracked / offline servers:** set `BOT_AUTH=offline` and any `BOT_USERNAME`.
  No account is required. Because offline mode doesn't tie a name to a login,
  you can run RCBOT **concurrently** with BOT using just a different username
  (set `RECORDER_USERNAME`).
- **Microsoft/Mojang servers:** the in-game name comes from the account, not
  `RECORDER_USERNAME`. To run alongside BOT you'd need a second account.
- Old replays are pruned automatically (older than 7 days, or when disk usage
  exceeds 80%), always keeping the 3 most recent.
