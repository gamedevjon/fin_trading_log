const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))
app.use(express.json())

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working!' })
})

console.log('Loading auth routes...')
try {
  const authRoutes = require('./routes/auth')
  app.use('/api/auth', authRoutes)
  console.log('Auth routes loaded successfully')
} catch (error) {
  console.error('Error loading auth routes:', error.message)
}

console.log('Loading trade routes...')
try {
  const tradeRoutes = require('./routes/trades')
  app.use('/api/trades', tradeRoutes)
  console.log('Trade routes loaded successfully')
} catch (error) {
  console.error('Error loading trade routes:', error.message)
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})