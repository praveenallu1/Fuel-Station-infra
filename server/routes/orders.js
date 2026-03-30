const express = require('express');
const pool = require('../config/database');

const router = express.Router();

// Get orders
router.get('/', async (req, res) => {
  try {
    const { supplierId, retailerId, status } = req.query;
    let query = 'SELECT * FROM orders WHERE 1=1';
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
    
    query += ' ORDER BY created_at DESC';
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create order
router.post('/', async (req, res) => {
  try {
    const { supplierId, retailerId, locationId, fuelType, quantityLiters, unitPrice } = req.body;
    const totalAmount = quantityLiters * unitPrice;
    const orderNumber = `ORD-${Date.now()}`;
    
    const result = await pool.query(
      'INSERT INTO orders (order_number, supplier_id, retailer_id, location_id, fuel_type, quantity_liters, unit_price, total_amount) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [orderNumber, supplierId, retailerId, locationId, fuelType, quantityLiters, unitPrice, totalAmount]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update order status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    
    const result = await pool.query(
      'UPDATE orders SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [status, req.params.id]
    );
    
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
