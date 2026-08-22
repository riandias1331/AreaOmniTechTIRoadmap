/**
 * https://github.com/settings/applications/new
 * Create a new OAuth App on GitHub to get client ID and secret.
 *
 * Set the Authorization callback URL to:
 * http://localhost:4001/auth/github/callback
 */

// .env file should contain your GitHub OAuth credentials
// GITHUB_CLIENT_ID=your_github_client_id
// GITHUB_CLIENT_SECRET=your_github_client_secret

//exemple
// GITHUB_CLIENT_ID=Ov23liIF6cmddWkMZmCZ
// GITHUB_CLIENT_SECRET=2057072353040d8c2b98c832c0db881318d76ff7


const express = require('express');
const axios = require('axios');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = 4001;
app.use(express.static(path.join(__dirname, 'public')));



// GitHub


app.get('/auth/github', (_req, res) => {
    const redirectUri = 'http://localhost:4001/auth/github/callback';
    const clientId = process.env.GITHUB_CLIENT_ID;

    const url = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&scope=user:email`;

    res.redirect(url);
});

app.get('/auth/github/callback', async (req, res) => {
    const code = req.query.code;

    const tokenRes = await axios.post(
        'https://github.com/login/oauth/access_token',
        {
            client_id: process.env.GITHUB_CLIENT_ID,
            client_secret: process.env.GITHUB_CLIENT_SECRET,
            code,
        },
        {
            headers: {
                Accept: 'application/json',
            },
        }
    );

    const accessToken = tokenRes.data.access_token;

    const userRes = await axios.get('https://api.github.com/user', {
        headers: { Authorization: `Bearer ${accessToken}` },
    });

    const emailRes = await axios.get('https://api.github.com/user/emails', {
        headers: { Authorization: `Bearer ${accessToken}` },
    });

    const email = emailRes.data.find((e) => e.primary && e.verified)?.email;

    console.log('✅ GitHub user:', {
        name: userRes.data.name,
        email,
    });

    // res.redirect('http://localhost:3001/success'); // react front-end
    res.redirect('/success.html');
});



app.listen(PORT, () => {
    console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
