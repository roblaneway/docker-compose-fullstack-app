const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const server = express()
const PORT = process.env.PORT || 3000

// Middleware
server.use(cors())
server.use(express.urlencoded({ extended: true }))
server.use(express.json())

// Database
mongoose.Promise = global.Promise
mongoose.connect('mongodb://db:27017/mydb', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB')
}).catch(err => {
  console.error('MongoDB connection error:', err)
  process.exit(1)
})

// ODM - Client model
const clientSchema = new mongoose.Schema({
  name: { type: String, required: true }
}, { timestamps: true })

const Client = mongoose.model('Client', clientSchema)

// REST API: keep same endpoints as node-restful produced
server.get('/clients', async (req, res) => {
  try {
    const clients = await Client.find().lean()
    res.json(clients)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

server.get('/clients/:id', async (req, res) => {
  try {
    const client = await Client.findById(req.params.id).lean()
    if (!client) return res.status(404).json({ error: 'Not found' })
    res.json(client)
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' })
  }
})

server.post('/clients', async (req, res) => {
  try {
    const doc = new Client(req.body)
    const saved = await doc.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

server.put('/clients/:id', async (req, res) => {
  try {
    const updated = await Client.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    if (!updated) return res.status(404).json({ error: 'Not found' })
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

server.delete('/clients/:id', async (req, res) => {
  try {
    const removed = await Client.findByIdAndDelete(req.params.id)
    if (!removed) return res.status(404).json({ error: 'Not found' })
    res.json({ success: true })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// Start Server
server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})