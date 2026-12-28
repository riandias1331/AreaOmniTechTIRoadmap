const Middleware = (req, res, next) => {
    // Middleware logic goes here
    console.log("Middleware executed");
    
    // Call next() to pass control to the next middleware or route handler
    next();
}

module.exports = Middleware;