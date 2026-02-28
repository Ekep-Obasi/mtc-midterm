import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import taskRoutes from "./routes/task.route.js";
import { config } from "./config/index.js";
import { connectDB } from "./config/db.js";
import { errorHandler } from "./middleware/error.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json()); // json body parser middleware
app.use("/api/tasks", taskRoutes); // task routes

connectDB();

app.use(errorHandler); // error handling middleware

process.on("unhandledRejection", (err) => {
  console.error("Unhandled rejection:", err);
  process.exit(1);
});

app.listen(config.PORT, () => {
  console.log(`Server is running on port ${config.PORT}`);
});
