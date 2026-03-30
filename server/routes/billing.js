const express = require('express');
const pool = require('../config/database');

const router = express.Router();

// Get invoices
router.get('/', async (req, res) => {
  try {
    const { supplierId, retailerId, status } = req.query;
    let query = 'SELECT * FROM billing WHERE 1=1';
    const params = [];
    
    if (supplierId) {
      query += ` AND supplier_id = $${params.length + 1}`;
      params.push(supplierId);
    }
    if (retailerId) {
      query += ` AND retailer_id = $${params.length + 1}`;
      params.push(retailerId);
    }
    if (status) {
      query += ` AND status = $${params.length + 1}`;
      params.push(status);
    }
    
    query += ' ORDER BY invoice_date DESC';
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create invoice from order
router.post('/', async (req, res) => {
  try {
    const { orderId, supplierId, retailerId, amount, dueDate } = req.body;
    
    const result = await pool.query(
      'INSERT INTO billing (order_id, supplier_id, retailer_id, amount, due_date) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [orderId, supplierId, retailerId, amount, dueDate]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Mark invoice as paid
router.patch('/:id/pay', async (req, res) => {
  try {
    const result = await pool.query(
      'UPDATE billing SET status = $1, paid_date = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      ['paid', req.params.id]
    );
    
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
