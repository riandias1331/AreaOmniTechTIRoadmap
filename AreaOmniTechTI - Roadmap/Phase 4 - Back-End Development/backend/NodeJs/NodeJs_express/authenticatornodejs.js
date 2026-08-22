// 1. What is Authentication?

// Authentication is the process of verifying who a user is. In web applications, this usually involves:

// Username/email + password

// Tokens (JWT, OAuth)

// Third-party logins (Google, Facebook, etc.)

// Once a user is authenticated, your app needs to remember them across requests. That’s where sessions and cookies come in.

// 2. Cookies

// A cookie is a small piece of data stored in the user’s browser. It’s sent along with every request to the server.

// Client-side storage

// Can store:

// Session IDs

// Tokens

// Preferences

// Can have options like:

// httpOnly → not accessible via JavaScript (security)

// secure → only sent over HTTPS

// expires / maxAge → lifetime of the cookie

// Example:

// res.cookie('user', 'Rian', { httpOnly: true, maxAge: 3600000 }); // 1 hour

// 3. Sessions

// A session is a way for the server to remember a user across multiple requests. Instead of storing all user data in the browser (like cookies), the server keeps it in memory, database, or a store like Redis.

// The server assigns a session ID to the user.

// This session ID is stored in a cookie on the client.

// On every request, the server checks the session ID to identify the user.

// Flow:

// User logs in → server creates a session (ID + user info).

// Server sends cookie with session ID.

// User makes another request → browser sends cookie.

// Server reads session ID → identifies user.

// Node.js Example (Express + express-session):

// const express = require('express');
// const session = require('express-session');

// const app = express();

// app.use(session({
//   secret: 'mySecretKey', // used to sign the session ID
//   resave: false,
//   saveUninitialized: true,
//   cookie: { maxAge: 60000 } // 1 min
// }));

// app.get('/', (req, res) => {
//   if (req.session.views) {
//     req.session.views++;
//     res.send(`Views: ${req.session.views}`);
//   } else {
//     req.session.views = 1;
//     res.send('Welcome! First visit.');
//   }
// });

// app.listen(3000, () => console.log('Server running on port 3000'));


// Explanation:

// req.session stores the user session.

// req.session.views counts page views for that session.

// The session ID is automatically stored in a cookie.

// 4. Key Differences: Cookies vs Sessions
// Feature	Cookies	Sessions
// Stored on	Client (browser)	Server
// Size	Small (~4KB)	Large (depends on server)
// Security	Less secure (can be stolen)	More secure (data stays server-side)
// Use case	Preferences, remember me	Authentication, sensitive info
// 5. How They Work Together

// User logs in

// Server creates session → stores user info

// Server sends cookie with session ID to browser

// Browser sends cookie on every request

// Server uses session ID from cookie to find user info

// This allows the server to authenticate users without them logging in every time.

// 6. Security Tips

// Always use httpOnly and secure cookies for authentication.

// Use a session store for production (like Redis, MongoDB) instead of memory.

// Regenerate session IDs on login to prevent session fixation attacks.

// Set proper session expiry to reduce risk.

// Summary

// Authentication → identifying users

// Cookies → small data stored in the browser, used to remember session ID or preferences

// Sessions → server-side storage of user info, linked via cookie

// Together → secure and convenient user login system

// If you want, I can make a diagram showing exactly how cookies and sessions interact in Node.js—it’s super helpful to visualize this flow.

// Do you want me to do that?