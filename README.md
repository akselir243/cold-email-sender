# Cold Email Sender

> Self-hosted cold email outreach tool — send personalized emails via SMTP with no subscriptions or API keys required.

Paste a CSV list of recipients, write a template with `{{name}}` and `{{company}}` variables, preview, and send. Emails go out one-by-one with a 5-second delay to avoid spam filters. Live status per recipient.

## Features

- **No SaaS, no subscriptions** — runs locally on your machine
- **SMTP support** — works with Gmail, Outlook, or any SMTP provider
- **Personalized templates** — `{{name}}` and `{{company}}` variables per recipient
- **CSV recipient list** — paste `email,Name,Company` one per line
- **Preview before sending** — see resolved variables before you send
- **Anti-spam delay** — 5-second gap between emails
- **Live send status** — per-recipient: pending → sending → sent / failed
- **Template persistence** — subject and body auto-saved in localStorage
- **Zero dependencies on the frontend** — vanilla HTML/CSS/JS, no build step

## Quick start

```bash
npm install
npm start
# Open http://localhost:3000
```

## Recipient format

Paste one per line in the UI:

```
matti@acme.fi,Matti,Acme Oy
liisa@beta.fi,Liisa,Beta Ltd
solo@gamma.fi
```

Name and company are optional — missing fields render as blank.

## Gmail setup

1. Enable 2-step verification on your Google account
2. Go to **Google Account → Security → App Passwords** and generate a password
3. In the UI: host `smtp.gmail.com`, port `465`, your Gmail address, app password

## Tech stack

Node.js · Express · Nodemailer · Vanilla JS (no framework)

## License

MIT
