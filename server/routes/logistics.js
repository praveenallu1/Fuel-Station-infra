const express = require('express');
const pool = require('../config/database');

const router = express.Router();

// Get deliveries
router.get('/', async (req, res) => {
  try {
    const { orderId, status } = req.query;
    let query = 'SELECT * FROM deliveries WHERE 1=1';
    const params = [];
    
    if (orderId) {
      query += ` AND order_id = $${params.length + 1}`;
      params.push(orderId);
    }
    if (status) {
      query += ` AND status = $${params.length + 1}`;
      params.push(status);
    }
    
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create delivery
router.post('/', async (req, res) => {
  try {
    const { orderId, driverName, vehicleRegistration } = req.body;
    
    const result = await pool.query(
      'INSERT INTO deliveries (order_id, driver_name, vehicle_registration) VALUES ($1, $2, $3) RETURNING *',
      [orderId, driverName, vehicleRegistration]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update delivery status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status, arrivalTime } = req.body;
    
    const result = await pool.query(
      'UPDATE deliveries SET status = $1, arrival_time = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3 RETURNING *',
      [status, arrivalTime, req.params.id]
    );
    
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
