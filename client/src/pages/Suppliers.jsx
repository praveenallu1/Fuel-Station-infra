import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const response = await axios.get('/api/suppliers')
        setSuppliers(response.data)
      } catch (err) {
        console.error('Error fetching suppliers:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchSuppliers()
  }, [])

  if (loading) return <div>Loading...</div>

  return (
    <div className="suppliers">
      <h1>Suppliers</h1>
      <div className="supplier-list">
        {suppliers.map(supplier => (
          <div key={supplier.id} className="supplier-card">
            <h3>{supplier.company_name}</h3>
            <p>ABN: {supplier.abn}</p>
            <p>Email: {supplier.contact_email}</p>
            <p>Fuel Types: {supplier.fuel_types}</p>
            <p>Status: {supplier.status}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
