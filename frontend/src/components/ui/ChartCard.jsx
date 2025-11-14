import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import './ChartCard.css'

const ChartCard = ({ title, data, chartType = 'bar' }) => {
  const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b']

  const renderChart = () => {
    switch (chartType) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" stroke="#fff" />
              <YAxis stroke="#fff" />
              <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid #3a3a3a' }} />
              <Legend />
              <Line type="monotone" dataKey="value" stroke="#667eea" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        )
      
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="label"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid #3a3a3a' }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )
      
      default: // bar
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" stroke="#fff" />
              <YAxis stroke="#fff" />
              <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid #3a3a3a' }} />
              <Legend />
              <Bar dataKey="value" fill="#667eea" />
            </BarChart>
          </ResponsiveContainer>
        )
    }
  }

  return (
    <div className="chart-card">
      <h4 className="chart-title">{title}</h4>
      <div className="chart-container">
        {renderChart()}
      </div>
    </div>
  )
}

export default ChartCard
