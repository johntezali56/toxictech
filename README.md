# Toxic-MD

Full-featured WhatsApp multi-device bot. This is the readable master source used for development and testing.

## Deployment guide

A complete host-by-host deployment guide is being prepared. Your WhatsApp session-linking website will be added here:

**WhatsApp session linking website:** `ADD_YOUR_WHATSAPP_LINKING_WEBSITE_URL_HERE`

Official WhatsApp channel: https://whatsapp.com/channel/0029VbEYJOG3WHTVTHXXHf0r  
Official discussion group: https://chat.whatsapp.com/Duw5BMqDYCF2ayanvZtLvG

Start by copying `.env.example` to `.env`, then fill in your session and `OWNER_NUMBER`. Never commit `.env` or share your session.

- Node.js: 22 or newer
- Start command: `npm start`
- Required environment values: `SESSION`, `OWNER_NUMBER`
- Optional: `ALWAYS_ONLINE=false`, `AUTOVIEW=false`, `PREFIX=.`

See `.env.example` for optional integrations.

## Updating

The owner of a deployed bot can check for updates and install them with `.update` and `.update bot` after the public update repository is configured.

## Security

All real API keys and WhatsApp sessions must be supplied through environment variables. Do not commit `.env`, `Session/`, or session files. Rotate any credentials that were previously embedded in source code.
