import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Orders from './pages/Orders'
import Suppliers from './pages/Suppliers'
import Retailers from './pages/Retailers'
import Billing from './pages/Billing'
import Login from './pages/Login'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/retailers" element={<Retailers />} />
        <Route path="/billing" element={<Billing />} />
      </Routes>
    </Router>
  )
}

export default App
