'use strict';

const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function render(tmpl, vars) {
  return tmpl.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) => vars[k] != null ? vars[k] : '');
}

app.post('/api/send', async (req, res) => {
  const { smtp, recipient, subject, body } = req.body;

  if (!smtp || !smtp.host || !smtp.port || !smtp.user || !smtp.pass) {
    return res.status(400).json({ success: false, error: 'Missing SMTP configuration.' });
  }
  if (!recipient || !recipient.email) {
    return res.status(400).json({ success: false, error: 'Missing recipient email.' });
  }
  if (!subject || !body) {
    return res.status(400).json({ success: false, error: 'Missing subject or body.' });
  }

  const port = parseInt(smtp.port, 10);
  const secure = port === 465;

  const transport = nodemailer.createTransport({
    host: smtp.host,
    port,
    secure,
    auth: { user: smtp.user, pass: smtp.pass },
  });

  const vars = { name: recipient.name || '', company: recipient.company || '' };
  const renderedSubject = render(subject, vars);
  const renderedBody = render(body, vars);

  try {
    const info = await transport.sendMail({
      from: smtp.user,
      to: recipient.email,
      subject: renderedSubject,
      text: renderedBody,
    });
    console.log(`Sent to ${recipient.email}: ${info.messageId}`);
    return res.json({ success: true, messageId: info.messageId });
  } catch (err) {
    console.error(`Failed to send to ${recipient.email}: ${err.message}`);
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`tilitoimisto-outreach listening on http://localhost:${PORT}`);
});
