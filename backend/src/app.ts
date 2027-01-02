import express from "express";
import cors from "cors";

import monitorRoutes from "./routes/monitor.routes";

import {
  notFoundHandler,
  errorHandler,
} from "./middleware/error.middleware";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// Root route
app.get("/", (_req, res) => {
  res.json({
    message: "Welcome to PulseWatch API",
    status: "running",
  });
});

// Health check
app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "healthy",
    service: "pulsewatch-backend",
  });
});

// Monitor routes
app.use("/api/monitors", monitorRoutes);

app.use(notFoundHandler);

app.use(errorHandler);

export default app;