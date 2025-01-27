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


// Users and their colors
const users = {
  Alex: "green",
  Ashley: "pink",
  Alon: "red",
  Gil: "blue",
  Nicole: 'purple',
  Hanna: "yellow"
};

// Message bodies
const messageBodies = [
 "OMG this is amazing!! 😍🔥",
"LUL LUL LUL",
"Did anyone else see that?! 😂",
"Shoutout to my bestie!",
"Let’s goooooo!!! 🚀",
"Y’all are crazy LOL",
"Bruh, that was wild!",
"HAHAHAHA this chat is lit 🔥",
"Wait, what just happened?!",
"Spam LUL if you’re hyped!",
"Alex is a legend, change my mind.",
"This stream >>> any other stream!",
"Can we talk about that clutch play?!",
"Mods asleep, spam Kappa",
"LOOOOL no way!",
"Best stream ever, hands down!",
"OMG Alex just roasted everyone LUL 🤣",
"Chat moving too fast, I can’t keep up!",
"SPAM if you’re having fun!",
"Someone clip that NOW!",
"Pink gang rise up! 💖",
"Who else has been here since the start?",
"10/10 stream, never gonna forget this!",
"LUL LUL Kappa LUL",
"This is better than Netflix!",
"Alex: breathes Chat: OMG LEGEND",
"Can we get some hype in the chat? 🚀",
"SPAM LUL if you love this stream!",
"Who needs sleep anyway?",
"Not me crying laughing over here!"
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
