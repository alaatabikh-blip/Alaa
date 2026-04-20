const express = require("express");
const app = express();

app.use(express.json());

// Webhook endpoint for TradingView alerts
app.post("/webhook", (req, res) => {
  console.log("Alert received:", req.body);
  res.send("OK");
});

// Default route
app.get("/", (req, res) => {
  res.send("TradingView Webhook Server is running!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

