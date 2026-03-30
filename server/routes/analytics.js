const express = require('express');
const pool = require('../config/database');

const router = express.Router();

// Get dashboard stats
router.get('/dashboard', async (req, res) => {
  try {
    const totalOrders = await pool.query('SELECT COUNT(*) FROM orders');
    const totalRevenue = await pool.query('SELECT SUM(total_amount) FROM orders WHERE status = $1', ['delivered']);
    const pendingOrders = await pool.query('SELECT COUNT(*) FROM orders WHERE status = $1', ['pending']);
    const activeSuppliers = await pool.query('SELECT COUNT(*) FROM suppliers WHERE status = $1', ['approved']);
    
    res.json({
      totalOrders: totalOrders.rows[0].count,
      totalRevenue: totalRevenue.rows[0].sum || 0,
      pendingOrders: pendingOrders.rows[0].count,
      activeSuppliers: activeSuppliers.rows[0].count
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get supplier performance
router.get('/supplier/:supplierId', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT fuel_type, COUNT(*) as order_count, SUM(quantity_liters) as total_liters, SUM(total_amount) as revenue FROM orders WHERE supplier_id = $1 GROUP BY fuel_type',
      [req.params.supplierId]
    );
    
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
