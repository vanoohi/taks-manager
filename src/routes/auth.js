const express = require('express')
const router = express.Router()
const bcrypt = require('bcrypt')
const User = require('../models/User.js')
const {userSchema} = require('../validation/schemas.js')
const jwt = require('jsonwebtoken')
require('dotenv').config()

router.post('/register', async (req,res) =>{
    const {error} = userSchema.validate(req.body)
    if (error) return res.status(400).json(error.message)
    const name = req.body.name
    const email = req.body.email
    const existingUser = await User.findOne({ email })
    if (existingUser) return res.status(400).json('user already exists')
    const password =  await bcrypt.hash(req.body.password, 10)
    const role = req.body.role
    await User.create({name: name, email:email, password: password, role: role})
    res.json('user registered')
})

router.post('/login', async (req,res) =>{
    const email = req.body.email
    const password =  req.body.password
    const foundUser = await User.findOne({email})
    if (!foundUser) return res.status(404).json('user not found')
    const truePass = await bcrypt.compare(password, foundUser.password)
    if (truePass){
        const accessToken = jwt.sign({
            id: foundUser._id, name:foundUser.name, email:foundUser.email, role:foundUser.role},
            process.env.JWT_SECRET1,
            {expiresIn: '15m'}
            
        )
        const refreshToken = jwt.sign({
            id:foundUser._id},
            process.env.JWT_SECRET2,
            {expiresIn:'7d'}
        )
        await User.findByIdAndUpdate(foundUser._id, {refreshToken: refreshToken})
        res.json({accesstoken: accessToken, refreshtoken: refreshToken})
    }else{
        res.status(401).json('password is incorrect')
    }
})

router.post('/refresh', async (req,res) => {
    const refreshToken = req.body.refreshToken
    try{
    const payload = jwt.verify(refreshToken, process.env.JWT_SECRET2)
    const foundUser = await User.findById(payload.id)
    if (!foundUser || foundUser.refreshToken !== refreshToken) return res.status(401).json('invalid refresh token')
    const newAccessToken = jwt.sign(
    { id:foundUser._id, name:foundUser.name, email:foundUser.email, role:foundUser.role},
            process.env.JWT_SECRET1,
            {expiresIn: '15m'}
    )
    res.json({accessToken: newAccessToken})
    }catch(e){
        res.status(401).json('jwt error')
    }
})


module.exports = router