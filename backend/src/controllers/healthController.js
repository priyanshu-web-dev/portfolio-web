import mongoose from "mongoose";

export const checkHealth = (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;

  res.status(dbConnected ? 200 : 503).json({
    success: dbConnected,
    message: dbConnected
      ? "Server and database are healthy"
      : "Database is not connected",
    database: dbConnected ? "connected" : "disconnected",
  });
};