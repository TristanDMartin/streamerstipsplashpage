# Mailchimp Integration Setup

## 🚀 Quick Setup

### 1. Get Your Mailchimp API Key
1. Go to [mailchimp.com](https://mailchimp.com) and sign in
2. Navigate to **Account > Extras > API Keys**
3. Click **Create A Key**
4. Copy the API key (format: `1234567890abcdef1234567890abcdef-us1`)

### 2. Get Your Audience ID
1. Go to **Audience > Settings > Audience name and defaults**
2. Copy the **Audience ID** (format: `1234567890`)

### 3. Update the Server Configuration
1. Open `server.js`
2. Replace these lines with your actual values:
   ```javascript
   const MAILCHIMP_API_KEY = 'YOUR_MAILCHIMP_API_KEY'; // Your API key here
   const MAILCHIMP_AUDIENCE_ID = 'YOUR_AUDIENCE_ID'; // Your audience ID here
   ```

### 4. Install Dependencies
```bash
npm install
```

### 5. Start the Server
```bash
npm run dev
```

### 6. Test the Form
- Open `http://localhost:3000`
- Fill out the signup form
- Check your Mailchimp audience for new subscribers

## 📊 What Gets Sent to Mailchimp

- **Email Address** - Primary subscriber field
- **First Name** - Stored in merge field `FNAME`
- **Platform** - Stored in merge field `PLATFORM`
- **Tags** - Subscribers are tagged with their platform (Apple/Android)

## 🔧 Features

- ✅ **Duplicate Handling** - Won't error if email already exists
- ✅ **Error Handling** - User-friendly error messages
- ✅ **Platform Tagging** - Easy to segment subscribers
- ✅ **Merge Fields** - Store name and platform preferences

## 📧 Email Marketing Benefits

- **Automated Welcome Emails** - Set up in Mailchimp
- **Platform-Specific Content** - Send different emails to Apple vs Android users
- **Launch Notifications** - Send updates when you launch
- **Analytics** - Track open rates, click rates, etc.

## 🚨 Troubleshooting

**Common Issues:**
- **API Key Error** - Make sure you copied the full API key
- **Audience ID Error** - Check that the audience ID is correct
- **Server Not Starting** - Run `npm install` first

**Need Help?**
- Check the console for error messages
- Verify your Mailchimp credentials
- Test with a simple email first
