import express from "express";
import { sendBookingConfirmation } from "../controller/bookingController.js";

const router = express.Router();

router.post("/", sendBookingConfirmation);

export default router;
