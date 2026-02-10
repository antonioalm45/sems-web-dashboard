const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 4000;
const HOST = "0.0.0.0";

app.use(cors());
app.use(express.json());

// API
app.get("/health", (req, res) => {
  res.json({ status: "ok", ts: Date.now() });
});

app.get("/api/data", (req, res) => {
  res.json({
    temp: 22.4,
    humidity: 48,
    co2: 563,
    voc: 0.85,
    lux: 125
  });
});

// Servir Frontend
const staticDir = path.join(__dirname, "..", "frontend", "dist");
app.use(express.static(staticDir));
app.get("*", (req, res) => {
  res.sendFile(path.join(staticDir, "index.html"));
});

app.listen(PORT, HOST, () => {
  console.log(`[SEMS] Backend+UI lista en http://${HOST}:${PORT}`);
});

