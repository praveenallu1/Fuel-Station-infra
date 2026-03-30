const express = require('express');
const pool = require('../config/database');

const router = express.Router();

// Get inventory for supplier
router.get('/supplier/:supplierId', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM inventory WHERE supplier_id = $1', [req.params.supplierId]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update inventory
router.put('/:id', async (req, res) => {
  try {
    const { quantityLiters, unitPrice } = req.body;
    
    const result = await pool.query(
      'UPDATE inventory SET quantity_liters = $1, unit_price = $2, last_updated = CURRENT_TIMESTAMP WHERE id = $3 RETURNING *',
      [quantityLiters, unitPrice, req.params.id]
    );
    
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Create inventory entry
router.post('/', async (req, res) => {
  try {
    const { supplierId, fuelType, quantityLiters, unitPrice } = req.body;
    
    const result = await pool.query(
      'INSERT INTO inventory (supplier_id, fuel_type, quantity_liters, unit_price) VALUES ($1, $2, $3, $4) RETURNING *',
      [supplierId, fuelType, quantityLiters, unitPrice]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
