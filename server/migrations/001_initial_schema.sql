-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  role VARCHAR(50) NOT NULL, -- 'supplier', 'retailer', 'admin'
  company_id INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Suppliers table
CREATE TABLE suppliers (
  id SERIAL PRIMARY KEY,
  company_name VARCHAR(255) NOT NULL,
  abn VARCHAR(11) UNIQUE NOT NULL,
  contact_email VARCHAR(255),
  contact_phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(50),
  postcode VARCHAR(10),
  fuel_types VARCHAR(255), -- 'petrol,diesel,lpg'
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'approved', 'suspended'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Retailers table
CREATE TABLE retailers (
  id SERIAL PRIMARY KEY,
  company_name VARCHAR(255) NOT NULL,
  abn VARCHAR(11) UNIQUE NOT NULL,
  contact_email VARCHAR(255),
  contact_phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(50),
  postcode VARCHAR(10),
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Retail Locations table
CREATE TABLE retail_locations (
  id SERIAL PRIMARY KEY,
  retailer_id INTEGER NOT NULL REFERENCES retailers(id),
  location_name VARCHAR(255),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(50),
  postcode VARCHAR(10),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  fuel_capacity DECIMAL(10, 2), -- in liters
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inventory table
CREATE TABLE inventory (
  id SERIAL PRIMARY KEY,
  supplier_id INTEGER NOT NULL REFERENCES suppliers(id),
  fuel_type VARCHAR(50) NOT NULL, -- 'petrol', 'diesel', 'lpg'
  quantity_liters DECIMAL(15, 2),
  unit_price DECIMAL(10, 4),
  last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  supplier_id INTEGER NOT NULL REFERENCES suppliers(id),
  retailer_id INTEGER NOT NULL REFERENCES retailers(id),
  location_id INTEGER NOT NULL REFERENCES retail_locations(id),
  fuel_type VARCHAR(50) NOT NULL,
  quantity_liters DECIMAL(15, 2),
  unit_price DECIMAL(10, 4),
  total_amount DECIMAL(15, 2),
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'confirmed', 'in_transit', 'delivered', 'cancelled'
  order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  delivery_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Deliveries table
CREATE TABLE deliveries (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id),
  driver_name VARCHAR(255),
  vehicle_registration VARCHAR(20),
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'in_transit', 'delivered', 'failed'
  departure_time TIMESTAMP,
  arrival_time TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Billing table
CREATE TABLE billing (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id),
  supplier_id INTEGER NOT NULL REFERENCES suppliers(id),
  retailer_id INTEGER NOT NULL REFERENCES retailers(id),
  amount DECIMAL(15, 2),
  status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'paid', 'overdue'
  invoice_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  due_date TIMESTAMP,
  paid_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_suppliers_abn ON suppliers(abn);
CREATE INDEX idx_retailers_abn ON retailers(abn);
CREATE INDEX idx_orders_supplier ON orders(supplier_id);
CREATE INDEX idx_orders_retailer ON orders(retailer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_inventory_supplier ON inventory(supplier_id);
CREATE INDEX idx_deliveries_order ON deliveries(order_id);
CREATE INDEX idx_billing_order ON billing(order_id);
