const roleMiddleware = (role) => {
    return (req,res,next) => {
    if(req.user && req.user.role === role) return next()
    res.status(403).json('forbidden')
    }
}

module.exports = roleMiddleware
