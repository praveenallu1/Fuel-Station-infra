import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('/api/analytics/dashboard')
        setStats(response.data)
      } catch (err) {
        console.error('Error fetching stats:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) return <div>Loading...</div>

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p>{stats?.totalOrders || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p>${stats?.totalRevenue?.toFixed(2) || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Pending Orders</h3>
          <p>{stats?.pendingOrders || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Active Suppliers</h3>
          <p>{stats?.activeSuppliers || 0}</p>
        </div>
      </div>
    </div>
  )
}
