exports.middlewareGlobal = (req, res, next) => {
    console.log()
    console.log('Passei middleware')
    console.log()

    next()
}