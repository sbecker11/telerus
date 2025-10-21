require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { generateCustomers, generateOrders, getTopCustomersByDateRange } = require('./dataGenerator');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Generate synthetic data on startup
console.log('Generating synthetic data...');
const customers = generateCustomers(parseInt(process.env.NUM_CUSTOMERS) || 1000);
const orders = generateOrders(
  parseInt(process.env.NUM_ORDERS) || 10000,
  customers,
  process.env.START_DATE || '2024-01-01',
  process.env.END_DATE || '2024-12-31',
  parseFloat(process.env.MIN_ORDER_TOTAL) || 1.00,
  parseFloat(process.env.MAX_ORDER_TOTAL) || 999.00
);
console.log(`Generated ${customers.length} customers and ${orders.length} orders`);

// Routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok',
    customers: customers.length,
    orders: orders.length
  });
});

app.get('/api/top-customers', (req, res) => {
  const { startDate, endDate } = req.query;
  
  if (!startDate || !endDate) {
    return res.status(400).json({ 
      error: 'Start date and end date are required' 
    });
  }

  try {
    const topCustomers = getTopCustomersByDateRange(
      customers,
      orders,
      startDate,
      endDate,
      10 // Top 10
    );
    
    res.json(topCustomers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

