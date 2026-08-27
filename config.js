// RCBOT config — loads connection details from .env.
require('dotenv').config()

module.exports = {
  serverHost: process.env.SERVER_HOST,
  serverPort: Number(process.env.SERVER_PORT) || 25565,
  botUsername: process.env.BOT_USERNAME,
  authMode: process.env.BOT_AUTH || 'microsoft', // 'microsoft' | 'mojang' | 'offline'
  version: process.env.BOT_VERSION || '1.21.11',
}
