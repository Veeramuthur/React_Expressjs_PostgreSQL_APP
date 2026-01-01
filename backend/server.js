import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/database.js";
import { errorHandler, corsHeaders } from "./middleware/errorHandler.js";
import supplierRoutes from "./routes/supplier.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.use(corsHeaders);

// Routes
app.use("/api/suppliers", supplierRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// Test database connection
app.get("/api/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      success: true,
      message: "Database connection successful",
      time: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API documentation:`);
  console.log(`GET    /api/suppliers              - Get all suppliers`);
  console.log(`GET    /api/suppliers/:id          - Get supplier by ID`);
  console.log(`POST   /api/suppliers              - Create new supplier`);
  console.log(`PUT    /api/suppliers/:id          - Update supplier`);
  console.log(`DELETE /api/suppliers/:id          - Delete supplier`);
  console.log(`GET    /api/suppliers/search/query - Search suppliers`);
  console.log(`GET    /api/suppliers/filter/advanced - Filter suppliers`);
});

export default app;
