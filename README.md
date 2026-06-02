# tilitoimisto-outreach

Cold email outreach tool with SMTP support for sending personalized emails to a CSV list of recipients.

## Features

- Simple web UI (vanilla HTML/CSS/JS, no frameworks)
- SMTP configuration (Gmail app password supported)
- Recipients: paste `email,Name,Company` one per line
- Email template editor with `{{name}}` and `{{company}}` variables
- Preview mode before sending
- Sends one-by-one with 5-second delay between emails
- Live per-recipient status (pending → sending → sent/failed)
- Template auto-saved to localStorage

## Usage

```bash
npm install
npm start
# Open http://localhost:3000
```

## Gmail setup

1. Enable 2FA on your Google account
2. Generate an App Password: Google Account → Security → App Passwords
3. Use `smtp.gmail.com`, port `465`, your email, and the app password
