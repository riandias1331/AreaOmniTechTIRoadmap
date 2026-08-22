/**
 * Example of Google OAuth 2.0 authentication using Node.js and Express.
 * https://console.cloud.google.com/apis/credentials
*/

// .env file should contain your GitHub and Google OAuth credentials
// GOOGLE_CLIENT_ID=your_google_client_id
// GOOGLE_CLIENT_SECRET=your_google_client_secret
//exemple
// # Google OAuth
// GOOGLE_CLIENT_ID=6155752708-iunuu4hj1jmj4duhljndc4d425u16at4.apps.googleusercontent.com
// GOOGLE_CLIENT_SECRET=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


const express = require('express');
const axios = require('axios');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = 4001;
app.use(express.static(path.join(__dirname, 'public')));


// Google

app.get('/auth/google', (_req, res) => {
    const redirectUri = 'http://localhost:4001/auth/google/callback';
    const clientId = process.env.GOOGLE_CLIENT_ID;

    const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=email profile&access_type=offline&prompt=consent`;
    res.redirect(url);
});

app.get('/auth/google/callback', async (req, res) => {
    const code = req.query.code;
    const redirectUri = 'http://localhost:4001/auth/google/callback';

    try {
        const tokenRes = await axios.post('https://oauth2.googleapis.com/token', {
            client_id: process.env.GOOGLE_CLIENT_ID,
            
            client_secret: process.env.GOOGLE_CLIENT_SECRET,
            code,
            redirect_uri: redirectUri,
            grant_type: 'authorization_code',
        });
        console.log(process.env.GOOGLE_CLIENT_ID);


        const accessToken = tokenRes.data.access_token;

        const profileRes = await axios.get(
            'https://www.googleapis.com/oauth2/v2/userinfo',
            {
                headers: { Authorization: `Bearer ${accessToken}` },
            }
        );

        console.log('🔗 Google User:', {
            name: profileRes.data.name,
            email: profileRes.data.email,
        });

        // res.redirect('http://localhost:3001/success'); // react front-end
        res.redirect('/success.html');
    } catch (err) {
        console.error('Google OAuth Error:', err);
        res.send('Google login failed');
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
