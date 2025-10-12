const express = require('express');
const cors = require('cors');
const axios = require('axios');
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
app.use(cors({
  origin: ['https://www.streamerstip.com', 'https://streamerstip-6cfdb.web.app', 'http://localhost:3000'],
  methods: ['POST'],
  credentials: true
}));
app.use(express.json());

// Mailchimp configuration from environment variables
const MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY;
const MAILCHIMP_AUDIENCE_ID = process.env.MAILCHIMP_AUDIENCE_ID;

if (!MAILCHIMP_API_KEY || !MAILCHIMP_AUDIENCE_ID) {
  console.error('ERROR: MAILCHIMP_API_KEY and MAILCHIMP_AUDIENCE_ID must be set as environment variables');
  process.exit(1);
}

const MAILCHIMP_SERVER_PREFIX = MAILCHIMP_API_KEY.split('-')[1] || 'us7';

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'StreamersTip API Server',
    endpoints: {
      health: '/health',
      signup: 'POST /api/signup'
    }
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Add subscriber to Mailchimp
app.post('/api/signup', async (req, res) => {
  try {
    const { name, email, platform } = req.body;

    // Validate required fields
    if (!name || !email || !platform) {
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

    console.log('Successfully added to Mailchimp:', email);
    res.json({ success: true, message: 'Successfully subscribed!' });

  } catch (error) {
    console.error('Mailchimp error:', error.response?.data || error.message);
    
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

app.listen(PORT, () => {
  console.log(`API Server running on port ${PORT}`);
});

