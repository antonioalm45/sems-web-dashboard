// backend/server.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 4000;
const HOST = "0.0.0.0"; // Importante en WSL para que responda desde Windows

app.use(cors());
app.use(express.json());

// Log al arrancar el proceso
console.log("[SEMS] Iniciando servidor…");

// Endpoint de salud
app.get("/health", (req, res) => {
  res.json({ status: "ok", ts: Date.now() });
});

// Endpoint de datos (dummy)
app.get("/api/data", (req, res) => {
  res.json({
    temp: 22.4,
    humidity: 48,
    co2: 563,
    voc: 0.85,
    lux: 125,
    ts: Date.now(),
  });
});

// Manejo de errores no capturados (para verlos siempre)
process.on("uncaughtException", (err) => {
  console.error("[SEMS] uncaughtException:", err);
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  console.error("[SEMS] unhandledRejection:", reason);
});

// Arranque del servidor
app.listen(PORT, HOST, () => {
  console.log(`[SEMS] Backend escuchando en http://${HOST}:${PORT}`);
});
