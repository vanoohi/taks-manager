const joi = require('joi')

const userSchema = joi.object({
    password: joi.string().min(6).required(),
    email: joi.string().email().required()
}).unknown(true)

const taskSchema = joi.object({
    taskName: joi.string().required(),
    description: joi.string(),
    progress: joi.string().valid('todo', 'in progress', 'done')
})

module.exports = {userSchema,taskSchema}