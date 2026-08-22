const Middleware = (req, res, next) => {
    console.log('Middleware executed');
    next();
}

module.exports = Middleware;