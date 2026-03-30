import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Retailers() {
  const [retailers, setRetailers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRetailers = async () => {
      try {
        const response = await axios.get('/api/retailers')
        setRetailers(response.data)
      } catch (err) {
        console.error('Error fetching retailers:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchRetailers()
  }, [])

  if (loading) return <div>Loading...</div>

  return (
    <div className="retailers">
      <h1>Retailers</h1>
      <div className="retailer-list">
        {retailers.map(retailer => (
          <div key={retailer.id} className="retailer-card">
            <h3>{retailer.company_name}</h3>
            <p>ABN: {retailer.abn}</p>
            <p>Email: {retailer.contact_email}</p>
            <p>Status: {retailer.status}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
