const express = require('express');
const http = require('http');
const WebSocket = require('ws');


// Users and their colors
const users = {
  Laex: "green",
  Xael: "pink",
  Alex: "red",
  Xela: "blue",
};

// Message bodies
const messageBodies = [
  "o LUL LUL LUL",
  "AAAAAAAAAAAAAAAAAAAA",
  "omg! ! ! ! ! LUL",
  "!mute",
  "aaaaaaaaaaa LUL",
  "its that way Kappa",
  "SPAM",
  "LUL",
];

// Helper function to get random items from an array
const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Generate random messages
const generateMessage = () => {
  const type = Math.random() < 0.8 ? "chat-message" : "time"; // 80% chat messages, 20% time messages

  if (type === "chat-message") {
    const username = getRandom(Object.keys(users));
    const color = users[username];
    const body = getRandom(messageBodies);
    return { type, payload: { user: { username, color }, body } };
  } else {
    const time = new Date().toTimeString().split(" ")[0]; // Current time in HH:MM:SS format
    return { type, payload: time };
  }
};

// Broadcast message to all connected clients
const broadcast = (message) => {
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
};




const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Serve a simple message to check the server is running
app.get('/', (req, res) => {
  res.send("WebSocket server is running!");
});

// Handle WebSocket connections
wss.on('connection', (ws) => {

   // Send a welcome message to the connected client
  ws.send(JSON.stringify({ type: "system", payload: "Welcome to the WebSocket server!" }));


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

// Send random messages at regular intervals
setInterval(() => {
  const message = generateMessage();
  broadcast(message);
}, 2000); // Broadcast every 2 seconds

// Start the server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});