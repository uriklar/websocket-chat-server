const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Serve a simple message to check the server is running
app.get('/', (req, res) => {
  res.send("WebSocket server is running!");
});

// Handle WebSocket connections
wss.on('connection', (ws) => {
  console.log('A client connected.');

  // Send a message to the client
  ws.send('Welcome to the WebSocket server!');

  // Handle messages received from the client
  ws.on('message', (message) => {
    console.log(`Received: ${message}`);
    ws.send(`You sent: ${message}`);
  });

  // Handle client disconnections
  ws.on('close', () => {
    console.log('Client disconnected.');
  });
});

// Start the server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});