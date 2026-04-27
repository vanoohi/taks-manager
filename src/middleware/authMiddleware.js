const jwt = require('jsonwebtoken')
require('dotenv').config()

const authMiddleware = (req,res,next) => {
    try{
        if(!req.headers.authorization) return res.status(401).json('no token')
        const token = req.headers.authorization.replace("Bearer ", "")
        req.user = jwt.verify(token, process.env.JWT_SECRET1)
        next()
            
    }
    catch(e){
        res.status(401).json('jwt error')
    }
}



module.exports = authMiddleware