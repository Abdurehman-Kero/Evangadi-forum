// server.js - WORKING VERSION
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./config/database"); // ADD THIS BACK

const app = express();
console.log("✅ Express app created");

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "API is working",
    database: "MAMP MySQL on port 8889",
  });
});

// Database test route
app.get("/db-check", (req, res) => {
  pool.query("SELECT 1 + 1 AS result", (err, results) => {
    if (err) {
      res.json({ error: err.message });
    } else {
      res.json({
        success: true,
        message: "Database connected!",
        result: results[0].result,
      });
    }
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server: http://localhost:${PORT}`);
});
