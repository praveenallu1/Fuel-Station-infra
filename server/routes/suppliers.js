const express = require('express');
const pool = require('../config/database');

const router = express.Router();

// Get all suppliers
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM suppliers WHERE status = $1', ['approved']);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get supplier by ID
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM suppliers WHERE id = $1', [req.params.id]);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create supplier
router.post('/', async (req, res) => {
  try {
    const { companyName, abn, contactEmail, contactPhone, address, city, state, postcode, fuelTypes } = req.body;
    
    const result = await pool.query(
      'INSERT INTO suppliers (company_name, abn, contact_email, contact_phone, address, city, state, postcode, fuel_types) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
      [companyName, abn, contactEmail, contactPhone, address, city, state, postcode, fuelTypes]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update supplier
router.put('/:id', async (req, res) => {
  try {
    const { companyName, contactEmail, contactPhone, address, city, state, postcode, fuelTypes, status } = req.body;
    
    const result = await pool.query(
      'UPDATE suppliers SET company_name = $1, contact_email = $2, contact_phone = $3, address = $4, city = $5, state = $6, postcode = $7, fuel_types = $8, status = $9, updated_at = CURRENT_TIMESTAMP WHERE id = $10 RETURNING *',
      [companyName, contactEmail, contactPhone, address, city, state, postcode, fuelTypes, status, req.params.id]
    );
    
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
