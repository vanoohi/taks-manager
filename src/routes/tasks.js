const express = require('express')
const router = express.Router()
const authMiddleware = require('../middleware/authMiddleware')

const task = require('../models/Task.js')
const roleMiddleware = require('../middleware/roleMiddleware.js')

router.post('/', authMiddleware, async (req,res) => {
    const name = req.body.name
    const progress = req.body.progress
    const description = req.body.description
    const existingTask = await task.findOne({name})
    if (existingTask) return res.status(400).json('task already exists')
    await task.create({name: name, progress: progress, description: description, owner: req.user.id})
    res.json('task cerated')
})

router.get('/', authMiddleware, async (req,res) =>{
    const data = await task.find({owner: req.user.id})
    res.json(data)
})

router.put('/:id', authMiddleware, async (req,res) =>{
    const id = req.params.id
    const foundTask = await task.findById(id)
    if(!foundTask) return res.status(404).json('task not found')
    if (foundTask.owner.toString() !== req.user.id) 
    return res.status(403).json('forbidden')
    await task.findByIdAndUpdate(id, req.body)
    res.json('task updated')
})

router.delete('/:id', authMiddleware, async (req,res) =>{
    const id = req.params.id
    const foundTask = await task.findById(id)
    if(!foundTask) return res.status(404).json('task not found')
    if (foundTask.owner.toString() !== req.user.id) 
    return res.status(403).json('forbidden')
    await task.findByIdAndDelete(id)
    res.json('task deleted')
} )

router.get('/all', authMiddleware, roleMiddleware('admin'), async (req,res) =>{
    const data = await task.find()
    res.json(data)
})
module.exports = router