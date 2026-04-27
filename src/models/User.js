const mongoose = require('mongoose')

const User = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: {type: String, default: "user"},
    refreshToken: String
})

const user = mongoose.model('User', User)

module.exports = user