const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');
const https = require('https');

// Create axios instance with SSL configuration
const api = axios.create({
  httpsAgent: new https.Agent({
    rejectUnauthorized: false
  })
});

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Mailchimp configuration
const MAILCHIMP_API_KEY = '557bd95b757bf2fddfc8ad22cd516075-us7';
const MAILCHIMP_AUDIENCE_ID = 'd293fae2ca';
const MAILCHIMP_SERVER_PREFIX = 'us7';

// Add subscriber to Mailchimp
app.post('/api/signup', async (req, res) => {
  try {
    console.log('Received signup request:', req.body);
    
    const { name, email, platform } = req.body;

    // Validate required fields
    if (!name || !email || !platform) {
      console.log('Missing required fields');
      return res.status(400).json({ 
        success: false, 
        message: 'Name, email, and platform are required' 
      });
    }

    // Prepare data for Mailchimp
    const mailchimpData = {
      email_address: email,
      status: 'subscribed',
      merge_fields: {
        FNAME: name,
        PLATFORM: platform
      },
      tags: [platform]
    };

    console.log('Sending to Mailchimp:', mailchimpData);

    // Send to Mailchimp
    const response = await api.post(
      `https://${MAILCHIMP_SERVER_PREFIX}.api.mailchimp.com/3.0/lists/${MAILCHIMP_AUDIENCE_ID}/members`,
      mailchimpData,
      {
        headers: {
          'Authorization': `apikey ${MAILCHIMP_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    console.log('Mailchimp response:', response.data);
    console.log('Successfully added to Mailchimp:', email);
    res.json({ success: true, message: 'Successfully subscribed!' });

  } catch (error) {
    console.error('Mailchimp error details:');
    console.error('Status:', error.response?.status);
    console.error('Data:', error.response?.data);
    console.error('Message:', error.message);
    
    // Handle specific Mailchimp errors
    if (error.response?.status === 400 && error.response?.data?.title === 'Member Exists') {
      return res.json({ success: true, message: 'You\'re already subscribed!' });
    }
    
    res.status(500).json({ 
      success: false, 
      message: 'Failed to subscribe. Please try again.' 
    });
  }
});

// Serve the HTML files
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, 'signup.html'));
});

app.listen(PORT, () => {
  console.log(`Debug server running on http://localhost:${PORT}`);
  console.log('Make sure to update the Mailchimp API key and audience ID in server.js');
});
