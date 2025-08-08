const axios = require('axios');
const https = require('https');

// Mailchimp configuration
const MAILCHIMP_API_KEY = '557bd95b757bf2fddfc8ad22cd516075-us7';
const MAILCHIMP_AUDIENCE_ID = 'd293fae2ca';
const MAILCHIMP_SERVER_PREFIX = 'us7';

// Create axios instance with SSL configuration
const api = axios.create({
  httpsAgent: new https.Agent({
    rejectUnauthorized: false
  })
});

async function testMailchimpConnection() {
  try {
    console.log('Testing Mailchimp connection...');
    
    // Test 1: Check if we can access the audience
    const audienceResponse = await api.get(
      `https://${MAILCHIMP_SERVER_PREFIX}.api.mailchimp.com/3.0/lists/${MAILCHIMP_AUDIENCE_ID}`,
      {
        headers: {
          'Authorization': `apikey ${MAILCHIMP_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    console.log('✅ Audience connection successful!');
    console.log('Audience name:', audienceResponse.data.name);
    console.log('Member count:', audienceResponse.data.stats.member_count);
    
    // Test 2: Try to add a test subscriber
    const testData = {
      email_address: 'test@streamerstip.com',
      status: 'subscribed',
      merge_fields: {
        FNAME: 'Test User',
        PLATFORM: 'apple'
      },
      tags: ['apple']
    };
    
    const addResponse = await api.post(
      `https://${MAILCHIMP_SERVER_PREFIX}.api.mailchimp.com/3.0/lists/${MAILCHIMP_AUDIENCE_ID}/members`,
      testData,
      {
        headers: {
          'Authorization': `apikey ${MAILCHIMP_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    console.log('✅ Test subscriber added successfully!');
    console.log('Subscriber ID:', addResponse.data.id);
    
  } catch (error) {
    console.error('❌ Mailchimp connection failed:');
    console.error('Status:', error.response?.status);
    console.error('Message:', error.response?.data?.title || error.message);
    console.error('Details:', error.response?.data);
  }
}

testMailchimpConnection();
