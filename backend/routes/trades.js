const express = require('express')
const pool = require('../config/database')
const jwt = require('jsonwebtoken')

const router = express.Router()

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '')
  
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.userId = decoded.userId
    next()
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' })
  }
}

// Get all trades for user
router.get('/', verifyToken, async (req, res) => {
  try {
    const trades = await pool.query(
      'SELECT * FROM trades WHERE user_id = $1 ORDER BY trade_date DESC',
      [req.userId]
    )
    res.json(trades.rows)
  } catch (error) {
    console.error(error.message)
    res.status(500).json({ message: 'Server error' })
  }
})

// Add new trade
router.post('/', verifyToken, async (req, res) => {
  try {
    const {
      trade_type,
      symbol,
      trade_date,
      quantity,
      price,
      contracts,
      strike_price,
      expiration_date,
      premium,
      dividend_amount
    } = req.body

    const newTrade = await pool.query(
      `INSERT INTO trades (
        user_id, trade_type, symbol, trade_date, quantity, price,
        contracts, strike_price, expiration_date, premium, dividend_amount
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
      [
        req.userId, trade_type, symbol, trade_date, quantity, price,
        contracts, strike_price, expiration_date, premium, dividend_amount
      ]
    )

    res.json(newTrade.rows[0])
  } catch (error) {
    console.error(error.message)
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router