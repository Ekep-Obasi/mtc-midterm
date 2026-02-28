import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import taskRoutes from './routes/task.route.js';
import { config } from "./config/index.js";
import { connectDB } from "./config/db.js";
import { errorHandler } from "./middleware/error.js";

dotenv.config();

const app = express();

app.use('/api/tasks', taskRoutes); // task routes

app.use(cors()); // cors middleware
app.use(express.json()); // json body parser middleware

connectDB();

app.use(errorHandler); // error handling middleware

process.on("unhandledRejection", (err) => {
  console.error("Unhandled rejection:", err);
  process.exit(1);
});

app.listen(config.port, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
