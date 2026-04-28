require('dotenv').config()
const express = require('express')
const user = require('./routes/auth.js')
const app = express()
require('./db')
const router = require('./routes/tasks.js')

app.use(express.json())



app.use('/auth', user)
app.use('/task', router )

app.listen(process.env.PORT)