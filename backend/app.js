const express = require('express');
const cors = require('cors');
const helmet = require('helmet'); // Security headers
const rateLimit = require('express-rate-limit'); // Request throttling

const authRoutes = require('./routes/authRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const massBookingRoutes = require('./routes/massBookingRoutes');
const ambulanceRoutes = require('./routes/ambulanceRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// 1. Security Headers Middleware
app.use(helmet()); 

// 2. Rate Limiting (100 requests per 15 minutes)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, 
  message: { success: false, message: 'Too many requests from this IP, please try again in 15 minutes' }
});
app.use('/api', limiter); // Apply limiter only to API routes

// 3. CORS Configuration
const corsOptions = {
  origin: process.env.CLIENT_URL || '*', // Restrict to trusted origin or allow all if not set
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
};
app.use(cors(corsOptions));

// 4. Body Parsers (with size limit to prevent payload attacks)
app.use(express.json({ limit: '10kb' }));

const adminRoutes = require('./routes/adminRoutes');

// 5. Routes
app.use('/api/auth', authRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/mass-bookings', massBookingRoutes);
app.use('/api/ambulance', ambulanceRoutes);
app.use('/api/admin', adminRoutes);

// Standard health check route for Deployment (like Render/AWS)
app.get('/api/health', (req, res) => {
    res.status(200).json({ 
      success: true, 
      message: 'Backend API is running flawlessly',
      environment: process.env.NODE_ENV || 'development'
    });
});

// 6. Error Handling Middlewares

// Catch-all for undefined routes
app.use(notFound);

// Custom centralized error handler
app.use(errorHandler);

module.exports = app;