res.cookie('user', 'Rian', { httpOnly: true, maxAge: 3600000 }); // 1 hour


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