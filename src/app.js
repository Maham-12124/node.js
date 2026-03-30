const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

// Routes Import
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');

// Error Middleware Import
const { errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// 1. Rate Limiter (Week 9: Security requirement)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per window
    message: "Too many requests, please try again later."
});

// 2. Global Middlewares
app.use(limiter);
app.use(cors());
app.use(express.json()); // Body parser (JSON data handle karne ke liye)
app.use(cookieParser()); // Cookie handling (JWT tokens ke liye)

// 3. API Routes
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

// 4. Default Route (Health Check)
app.get('/', (req, res) => {
    res.send('API is running correctly...');
});

// 5. Global Error Handling Middleware (Must be after all routes)
app.use(errorHandler);

module.exports = app;