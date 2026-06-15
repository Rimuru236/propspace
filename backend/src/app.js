const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const propertyRoutes = require('./routes/propertyRoutes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || '*',
  })
);
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'propspace-api' });
});

app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
