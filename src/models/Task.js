const mongoose = require('mongoose')

const Schema = new mongoose.Schema({
    name: String,
    progress: String,
    description: String,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
})

const task = mongoose.model('Task', Schema)

module.exports = task