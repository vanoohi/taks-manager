const mongoose = require('mongoose')

mongoose.connect('mongodb://localhost:27017/task-manager')


// const mongoose = require('mongoose')

// const Schema = mongoose.Schema({
//     taskId: Number,
//     taskName: String,
//     progress: String
// })
// const User = mongoose.Schema({
//     userId: Number,
//     userName: String,
//     email: String,
//     password: String,
// })


// const task = mongoose.model(Schema)

// module.exports = task