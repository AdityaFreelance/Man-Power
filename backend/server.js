const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

const users = require('./data/users.json');
const vendors = require('./data/vendors.json');
const services = require('./data/services.json');
const bookings = require('./data/bookings.json');
const payments = require('./data/payments.json');
const reviews = require('./data/reviews.json');

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

// API routes
app.get('/api/users', (req, res) => {
  res.json(users);
});

app.get('/api/vendors', (req, res) => {
  res.json(vendors);
});

app.get('/api/services', (req, res) => {
    let filteredServices = services;

    if (req.query.category) {
        filteredServices = filteredServices.filter(service => {
            const vendor = vendors.find(v => v.id === service.vendorId);
            return vendor && vendor.category.toLowerCase() === req.query.category.toLowerCase();
        });
    }

    if (req.query.location) {
        filteredServices = filteredServices.filter(service => {
            const vendor = vendors.find(v => v.id === service.vendorId);
            return vendor && vendor.location.toLowerCase() === req.query.location.toLowerCase();
        });
    }

    if (req.query.price) {
        const maxPrice = parseInt(req.query.price, 10);
        filteredServices = filteredServices.filter(service => service.price <= maxPrice);
    }

    res.json(filteredServices);
});

app.get('/api/bookings', (req, res) => {
  res.json(bookings);
});

app.get('/api/payments', (req, res) => {
  res.json(payments);
});

app.get('/api/reviews', (req, res) => {
  res.json(reviews);
});

// Mock Razorpay payment flow
app.post('/api/create-order', (req, res) => {
    const { amount } = req.body;
    const order_id = `order_mock_${Date.now()}`;
    res.json({ order_id, amount });
});

app.post('/api/verify-payment', (req, res) => {
    const { order_id, payment_id } = req.body;
    // In a real scenario, you would verify the payment with Razorpay
    if (payment_id) {
        res.json({ status: 'success', order_id });
    } else {
        res.status(400).json({ status: 'failure', order_id });
    }
});


app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});
