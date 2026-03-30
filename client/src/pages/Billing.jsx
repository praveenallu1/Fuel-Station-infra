import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Billing() {
  const [invoices, setInvoices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const response = await axios.get('/api/billing')
        setInvoices(response.data)
      } catch (err) {
        console.error('Error fetching invoices:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchInvoices()
  }, [])

  if (loading) return <div>Loading...</div>

  return (
    <div className="billing">
      <h1>Billing & Invoices</h1>
      <table>
        <thead>
          <tr>
            <th>Invoice ID</th>
            <th>Order ID</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map(invoice => (
            <tr key={invoice.id}>
              <td>{invoice.id}</td>
              <td>{invoice.order_id}</td>
              <td>${invoice.amount?.toFixed(2)}</td>
              <td>{invoice.status}</td>
              <td>{new Date(invoice.due_date).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
