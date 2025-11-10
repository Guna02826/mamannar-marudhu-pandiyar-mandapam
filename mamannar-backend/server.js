import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import bookingRoute from "./routes/bookingRoute.js";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
connectDB();

app.use("/api/bookings", bookingRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}/`);
});
