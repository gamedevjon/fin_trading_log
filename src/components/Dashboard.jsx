import React, { useState } from 'react'
import AddTrade from './AddTrade'

function Dashboard() {
  const [trades, setTrades] = useState([])
  const [activeTab, setActiveTab] = useState('all')

  const addTrade = (newTrade) => {
    console.log('Adding trade to dashboard:', newTrade)
    setTrades([...trades, newTrade])
  }

  const formatTradeDisplay = (trade) => {
    const isStockTrade = trade.type === 'Buy Stock' || trade.type === 'Sell Stock'
    const isOptionTrade = trade.type === 'Sell Covered Call' || trade.type === 'Sell Cash Secured Put'
    
    if (isStockTrade) {
      const totalAmount = (trade.quantity * trade.price).toFixed(2)
      return `${trade.date} - ${trade.type} ${trade.quantity} ${trade.symbol} @ $${trade.price} (Total: $${totalAmount})`
    }
    
    if (isOptionTrade) {
      const totalPremium = (trade.contracts * trade.premium * 100).toFixed(2)
      return `${trade.date} - ${trade.type} ${trade.contracts} ${trade.symbol} $${trade.strikePrice} exp ${trade.expirationDate} @ $${trade.premium} (Total Premium: $${totalPremium})`
    }
    
    return `${trade.date} - ${trade.type} ${trade.symbol}`
  }

  const stockTrades = trades.filter(trade => trade.type === 'Buy Stock' || trade.type === 'Sell Stock')
  const optionTrades = trades.filter(trade => trade.type === 'Sell Covered Call' || trade.type === 'Sell Cash Secured Put')
  const dividendTrades = trades.filter(trade => trade.type === 'Enter Dividend')

  const getFilteredTrades = () => {
    switch(activeTab) {
      case 'stocks': return stockTrades
      case 'options': return optionTrades
      case 'dividends': return dividendTrades
      default: return trades.filter(trade => trade.type !== 'Enter Dividend') // Exclude dividends from "All"
    }
  }

  return (
    <div>
      <h2>Portfolio Dashboard</h2>
      <p>This Month's Income: $0.00</p>
      <p>Total Portfolio Value: $0.00</p>
      <p>Total Trades: {trades.length}</p>
      
      <AddTrade onAddTrade={addTrade} />
      
      <h3>Trade History</h3>
      
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={() => setActiveTab('all')}
          style={{ 
            marginRight: '10px', 
            backgroundColor: activeTab === 'all' ? '#3498db' : '#ecf0f1',
            color: activeTab === 'all' ? 'white' : 'black',
            border: 'none',
            padding: '10px 15px',
            cursor: 'pointer',
            borderRadius: '5px'
          }}
        >
          All ({trades.filter(trade => trade.type !== 'Enter Dividend').length})
        </button>
        <button 
          onClick={() => setActiveTab('stocks')}
          style={{ 
            marginRight: '10px', 
            backgroundColor: activeTab === 'stocks' ? '#3498db' : '#ecf0f1',
            color: activeTab === 'stocks' ? 'white' : 'black',
            border: 'none',
            padding: '10px 15px',
            cursor: 'pointer',
            borderRadius: '5px'
          }}
        >
          Stocks ({stockTrades.length})
        </button>
        <button 
          onClick={() => setActiveTab('options')}
          style={{ 
            marginRight: '10px',
            backgroundColor: activeTab === 'options' ? '#3498db' : '#ecf0f1',
            color: activeTab === 'options' ? 'white' : 'black',
            border: 'none',
            padding: '10px 15px',
            cursor: 'pointer',
            borderRadius: '5px'
          }}
        >
          Options ({optionTrades.length})
        </button>
        <button 
          onClick={() => setActiveTab('dividends')}
          style={{ 
            backgroundColor: activeTab === 'dividends' ? '#3498db' : '#ecf0f1',
            color: activeTab === 'dividends' ? 'white' : 'black',
            border: 'none',
            padding: '10px 15px',
            cursor: 'pointer',
            borderRadius: '5px'
          }}
        >
          Dividends ({dividendTrades.length})
        </button>
      </div>

      {activeTab === 'dividends' ? (
        // Dividend Table
        dividendTrades.length === 0 ? (
          <p>No dividends recorded yet. Add your first dividend above!</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Date</th>
                <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Symbol</th>
                <th style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {dividendTrades.map((trade, index) => (
                <tr key={index} style={{ borderBottom: '1px solid #dee2e6' }}>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{trade.date}</td>
                  <td style={{ padding: '12px', border: '1px solid #dee2e6', fontWeight: 'bold' }}>{trade.symbol}</td>
                  <td style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6', fontWeight: 'bold', color: '#27ae60' }}>
                    ${trade.dividendAmount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      ) : (
        // Stock/Options Table
        getFilteredTrades().length === 0 ? (
          <p>No {activeTab === 'all' ? '' : activeTab} trades yet. Add your first trade above!</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Date</th>
                <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Type</th>
                <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Symbol</th>
                <th style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6' }}>Qty/Contracts</th>
                <th style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6' }}>Price/Strike</th>
                <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Expiration</th>
                <th style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6' }}>Premium/Total</th>
              </tr>
            </thead>
            <tbody>
              {getFilteredTrades().map((trade, index) => {
                const isStockTrade = trade.type === 'Buy Stock' || trade.type === 'Sell Stock'
                const isOptionTrade = trade.type === 'Sell Covered Call' || trade.type === 'Sell Cash Secured Put'
                
                return (
                  <tr key={index} style={{ borderBottom: '1px solid #dee2e6' }}>
                    <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{trade.date}</td>
                    <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{trade.type}</td>
                    <td style={{ padding: '12px', border: '1px solid #dee2e6', fontWeight: 'bold' }}>{trade.symbol}</td>
                    <td style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6' }}>
                      {isStockTrade ? trade.quantity : trade.contracts}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6' }}>
                      ${isStockTrade ? trade.price : trade.strikePrice}
                    </td>
                    <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                      {isOptionTrade ? trade.expirationDate : '-'}
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right', border: '1px solid #dee2e6', fontWeight: 'bold' }}>
                      ${isStockTrade 
                        ? (trade.quantity * trade.price).toFixed(2) 
                        : (trade.contracts * trade.premium * 100).toFixed(2)
                      }
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )
      )}
    </div>
  )
}

export default Dashboard