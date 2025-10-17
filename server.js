// server.js
const express = require('express');
const cors = require('cors');
const http = require('http');
const os = require('os');
const productsRoutes = require('./routes/products');

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Use product routes
app.use('/products', productsRoutes);

// Create HTTP server
const server = http.createServer(app);

// Log every request method and URL
server.on('request', (req, res) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
});

// Print system info when server starts
server.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log('🖥️ System Info:');
  console.log(`Platform: ${os.platform()}`);
  console.log(`CPU Cores: ${os.cpus().length}`);
  console.log(`Hostname: ${os.hostname()}`);
});
