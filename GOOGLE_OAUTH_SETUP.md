# Google OAuth Setup Guide

## Setting up Google Sign-In for FoodHub

To enable Gmail login functionality, you need to set up a Google OAuth 2.0 Client ID. Follow these steps:

### 1. Create a Google Cloud Project

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Identity API

### 2. Configure OAuth Consent Screen

1. In the Google Cloud Console, go to "APIs & Services" > "OAuth consent screen"
2. Choose "External" user type
3. Fill in the required information:
   - **App name**: FoodHub Restaurant
   - **User support email**: Your email
   - **Developer contact information**: Your email
4. Add your domain to authorized domains (if deploying to a custom domain)

### 3. Create OAuth 2.0 Client ID

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth 2.0 Client IDs"
3. Choose "Web application" as application type
4. Add authorized origins:
   - For development: `http://localhost:5174`
   - For production: Your domain (e.g., `https://yourdomain.com`)
5. Add authorized redirect URIs:
   - For development: `http://localhost:5174`
   - For production: Your domain

### 4. Get Your Client ID

1. After creating the OAuth client, copy the "Client ID"
2. In your `Login.jsx` file, replace `'YOUR_GOOGLE_CLIENT_ID_HERE'` with your actual Client ID:

```javascript
client_id: '123456789-abcdefghijklmnopqrstuvwxyz.apps.googleusercontent.com',
```

### 5. Security Notes

- **Never commit your Client ID to version control**
- **Use environment variables in production**
- **Restrict your Client ID to specific domains only**

### 6. Testing

1. Start your development server: `npm run dev`
2. Navigate to the login page
3. Click the "Sign in with Google" button
4. Select your Gmail account
5. Grant permissions when prompted

### 7. Production Deployment

When deploying to production:

1. Add your production domain to authorized origins and redirect URIs
2. Consider using environment variables for the Client ID
3. Update the OAuth consent screen with production information

### Troubleshooting

- **"Invalid client" error**: Check that your Client ID is correct and matches the authorized domains
- **"Redirect URI mismatch"**: Ensure your redirect URIs match exactly
- **Button not showing**: Check browser console for JavaScript errors

### Environment Variables (Recommended for Production)

Create a `.env` file in your project root:

```
VITE_GOOGLE_CLIENT_ID=your_client_id_here
```

Then update the Login.jsx to use:

```javascript
client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
```

## Support

If you encounter issues, check the [Google Identity documentation](https://developers.google.com/identity/gsi/web) or the browser console for error messages.