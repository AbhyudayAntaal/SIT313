const express = require('express');
const sgMail = require('@sendgrid/mail');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config(); 

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/subscribe', async (req, res) => {
    const subscriberEmail = req.body.email;

    if (!subscriberEmail) {
        return res.status(400).send('Email is required');
    }

    const msg = {
        to: subscriberEmail, 
        from: process.env.VERIFIED_SENDER_EMAIL, 
        subject: 'Welcome to DEV@Deakin!',
        text: 'Thank you for subscribing to DEV@Deakin. We\'re excited to have you on board!',
        html: '<strong>Thank you for subscribing to DEV@Deakin!</strong><p>We\'re excited to have you on board. Stay tuned for updates!</p>',
    };

    try {
        await sgMail.send(msg); 
        res.send('Subscription successful! Welcome email sent.');
    } catch (error) {
        console.error('Error sending email:', error.response ? error.response.body : error);
        res.status(500).send('Error sending welcome email. Please try again.');
    }
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});