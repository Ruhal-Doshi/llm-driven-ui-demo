import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import './StockChart.css'

const StockChart = ({ ticker, timeRange = '1Y', currentPrice, change, changePercent }) => {
  // Generate mock historical data based on current price
  const generateMockData = () => {
    const points = 30
    const data = []
    const basePrice = currentPrice - change
    
    for (let i = 0; i < points; i++) {
      const variance = (Math.random() - 0.5) * (basePrice * 0.1)
      const trend = (i / points) * change
      const price = basePrice + trend + variance
      
      data.push({
        date: `Day ${i + 1}`,
        price: parseFloat(price.toFixed(2))
      })
    }
    
    return data
  }

  const data = generateMockData()
  const isPositive = change >= 0

  return (
    <div className="stock-chart">
      <div className="stock-header">
        <div className="stock-info">
          <h3 className="stock-ticker">{ticker}</h3>
          <span className="stock-timerange">{timeRange}</span>
        </div>
        <div className="stock-price-info">
          <div className="stock-current-price">${currentPrice.toFixed(2)}</div>
          <div className={`stock-change ${isPositive ? 'positive' : 'negative'}`}>
            {isPositive ? '↑' : '↓'} ${Math.abs(change).toFixed(2)} ({changePercent > 0 ? '+' : ''}{changePercent.toFixed(2)}%)
          </div>
        </div>
      </div>
      
      <div className="stock-chart-container">
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#3a3a3a" />
            <XAxis 
              dataKey="date" 
              stroke="#888" 
              tick={false}
              label={{ value: timeRange, position: 'insideBottomRight', offset: -5 }}
            />
            <YAxis 
              stroke="#888" 
              domain={['auto', 'auto']}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip 
              contentStyle={{ 
                background: '#1a1a1a', 
                border: '1px solid #3a3a3a',
                borderRadius: '8px'
              }}
              formatter={(value) => [`$${value}`, 'Price']}
            />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke={isPositive ? '#2ecc71' : '#e74c3c'}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default StockChart
