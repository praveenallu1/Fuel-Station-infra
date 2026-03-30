const express = require('express');
const pool = require('../config/database');

const router = express.Router();

// Get all retailers
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM retailers');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get retailer locations
router.get('/:id/locations', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM retail_locations WHERE retailer_id = $1', [req.params.id]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create retailer
router.post('/', async (req, res) => {
  try {
    const { companyName, abn, contactEmail, contactPhone, address, city, state, postcode } = req.body;
    
    const result = await pool.query(
      'INSERT INTO retailers (company_name, abn, contact_email, contact_phone, address, city, state, postcode) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [companyName, abn, contactEmail, contactPhone, address, city, state, postcode]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Add location to retailer
router.post('/:id/locations', async (req, res) => {
  try {
    const { locationName, address, city, state, postcode, latitude, longitude, fuelCapacity } = req.body;
    
    const result = await pool.query(
      'INSERT INTO retail_locations (retailer_id, location_name, address, city, state, postcode, latitude, longitude, fuel_capacity) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
      [req.params.id, locationName, address, city, state, postcode, latitude, longitude, fuelCapacity]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
