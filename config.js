// RCBOT config — loads connection details from .env.
require('dotenv').config()

module.exports = {
  serverHost: process.env.SERVER_HOST,
  serverPort: Number(process.env.SERVER_PORT) || 25565,
  botUsername: process.env.BOT_USERNAME || 'Sk_king',
  authMode: process.env.BOT_AUTH || 'offline', // cracked server: 'offline' (no account needed)
  version: process.env.BOT_VERSION || '1.21.11',
}
