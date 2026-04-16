module.exports = (fn) => { // Export a function that takes an async function (fn) as argument
    return (req, res, next) => { // Return a new middleware function (req, res, next)
        fn(req, res, next).catch(next); // Execute fn and catch any async errors, pass them to next() (Express error handler)
    }
}