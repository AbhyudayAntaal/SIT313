require('dotenv').config(); // Load environment variables
const express = require('express');
const bodyParser = require('body-parser');
const sgMail = require('@sendgrid/mail');

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json());

// Set SendGrid API key
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// CORS middleware to allow requests from React (localhost:3001)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3001');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  next();
});

// POST route for sending welcome email
app.post('/subscribe', (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  const msg = {
    to: email,
    from: process.env.VERIFIED_SENDER, // Your verified sender
    subject: 'Welcome to DEV@Deakin!',
    text: 'Thank you for subscribing to our newsletter. Stay tuned for updates!',
    html: '<strong>Thank you for subscribing to DEV@Deakin!</strong><p>Stay tuned for daily insights, articles, and more.</p>',
  };

  sgMail
    .send(msg)
    .then(() => {
      res.status(200).json({ message: 'Welcome email sent successfully' });
    })
    .catch((error) => {
      console.error(error);
      res.status(500).json({ error: 'Failed to send email' });
    });
});

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});