// header -> 


app.get('/headers', (req, res) => {
    const headers = req.headers;
    res.send(`Headers: ${JSON.stringify(headers)}`);
});
