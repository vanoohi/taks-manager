const express = require('express')
const user = require('./routes/auth.js')
const app = express()
require('dotenv').config()
require('./db')

app.use(express.json())




app.use('/auth', user)

app.listen(process.env.PORT)