import React, { useState } from 'react'

function AddTrade({ onAddTrade }) {
  const [tradeType, setTradeType] = useState('Buy Stock')
  const [symbol, setSymbol] = useState('')
  const [quantity, setQuantity] = useState('')
  const [price, setPrice] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  
  // Options-specific fields
  const [contracts, setContracts] = useState('')
  const [strikePrice, setStrikePrice] = useState('')
  const [expirationDate, setExpirationDate] = useState('')
  const [premium, setPremium] = useState('')
  
  // Dividend-specific fields
  const [dividendAmount, setDividendAmount] = useState('')
  
  const isStockTrade = tradeType === 'Buy Stock' || tradeType === 'Sell Stock'
  const isOptionTrade = tradeType === 'Sell Covered Call' || tradeType === 'Sell Cash Secured Put'
  const isDividendTrade = tradeType === 'Enter Dividend'
  
  const tradeTypes = ['Buy Stock', 'Sell Stock', 'Sell Cash Secured Put', 'Sell Covered Call', 'Enter Dividend']
  
  const handleSubmit = (e) => {
    console.log('Form submitted!')
    e.preventDefault()
    
    const newTrade = {
      date,
      type: tradeType,
      symbol: symbol.toUpperCase(),
      ...(isStockTrade && {
        quantity: parseInt(quantity),
        price: parseFloat(price)
      }),
      ...(isOptionTrade && {
        contracts: parseInt(contracts),
        strikePrice: parseFloat(strikePrice),
        expirationDate,
        premium: parseFloat(premium)
      }),
      ...(isDividendTrade && {
        dividendAmount: parseFloat(dividendAmount)
      })
    }
    
    console.log('New trade:', newTrade)
    onAddTrade(newTrade)
    
    // Reset form
    setSymbol('')
    setQuantity('')
    setPrice('')
    setContracts('')
    setStrikePrice('')
    setExpirationDate('')
    setPremium('')
    setDividendAmount('')
  }

  return (
    <div>
      <h3>Add New Trade</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Date:</label>
          <input 
            type="date" 
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label>Trade Type:</label>
          <div style={{ marginTop: '10px' }}>
            {tradeTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTradeType(type)}
                style={{
                  marginRight: '10px',
                  marginBottom: '10px',
                  backgroundColor: tradeType === type ? '#3498db' : '#ecf0f1',
                  color: tradeType === type ? 'white' : 'black',
                  border: 'none',
                  padding: '10px 15px',
                  cursor: 'pointer',
                  borderRadius: '5px'
                }}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
        
        <div>
          <label>Symbol:</label>
          <input 
            type="text" 
            placeholder="AAPL" 
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            required
          />
        </div>
        
        {isStockTrade && (
          <>
            <div>
              <label>Quantity:</label>
              <input 
                type="number" 
                placeholder="100"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
            </div>
            
            <div>
              <label>Price per Share:</label>
              <input 
                type="number" 
                step="0.01"
                placeholder="150.00"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>
          </>
        )}
        
        {isOptionTrade && (
          <>
            <div>
              <label>Contracts:</label>
              <input 
                type="number" 
                placeholder="1"
                value={contracts}
                onChange={(e) => setContracts(e.target.value)}
                required
              />
            </div>
            
            <div>
              <label>Strike Price:</label>
              <input 
                type="number" 
                step="0.01"
                placeholder="150.00"
                value={strikePrice}
                onChange={(e) => setStrikePrice(e.target.value)}
                required
              />
            </div>
            
            <div>
              <label>Expiration Date:</label>
              <input 
                type="date"
                value={expirationDate}
                onChange={(e) => setExpirationDate(e.target.value)}
                required
              />
            </div>
            
            <div>
              <label>Premium per Contract:</label>
              <input 
                type="number" 
                step="0.01"
                placeholder="2.50"
                value={premium}
                onChange={(e) => setPremium(e.target.value)}
                required
              />
            </div>
          </>
        )}
        
        {isDividendTrade && (
          <div>
            <label>Dividend Amount:</label>
            <input 
              type="number" 
              step="0.01"
              placeholder="25.00"
              value={dividendAmount}
              onChange={(e) => setDividendAmount(e.target.value)}
              required
            />
          </div>
        )}
        
        <button type="submit">Add Trade</button>
      </form>
    </div>
  )
}

export default AddTrade