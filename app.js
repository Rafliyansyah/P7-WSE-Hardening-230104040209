require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const ratelimit = require('express-rate-limit');

const app = express();
app.use(express.json());

// Middleware keamanan
app.use(helmet());
app.use(cors({ origin: 'http://localhost:5173' }));

// Logging
app.use(morgan('combined'));

// Rate limiter
const limiter = ratelimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 50,
  message: { 
    status: "fail", 
    message: "Terlalu banyak request, coba lagi nanti." 
  }
});
app.use(limiter);

// 🔹 Routes & controller
const taskRoutes = require('./routes/tasksRoutes');
const { getInfo } = require('./controllers/tasksController'); // ✅ cukup sekali di sini

app.use('/api/tasks', taskRoutes);

// 🔹 Informasi service
app.get('/api/info', getInfo);

// 🔹 Route untuk tes Internal Server Error
app.get('/api/error-test', (req, res, next) => {
  const err = new Error('Simulasi internal server error');
  err.statusCode = 500;
  next(err); // dilempar ke global error handler
});

// 🔹 Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Global error handler (HARUS paling bawah sebelum listen)
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
