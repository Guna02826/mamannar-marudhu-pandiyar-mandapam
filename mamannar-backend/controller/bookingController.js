import { sendMail } from "../utils/sendMail.js";
import Booking from "../models/Booking.js";

export const sendBookingConfirmation = async (req, res) => {
  try {
    const { name, email, phone, date, message } = req.body;

    // --- Validation ---
    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Name is required." });
    }
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      return res.status(400).json({ message: "Valid email is required." });
    }
    if (!phone || !/^\+?\d{7,15}$/.test(phone)) {
      return res.status(400).json({ message: "Valid phone number is required." });
    }
    if (!date) {
      return res.status(400).json({ message: "Date is required." });
    }

    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) {
      return res.status(400).json({ message: "Invalid date format." });
    }

    // Create booking object but don't save yet
    const booking = new Booking({
      name,
      email,
      phone,
      date: parsedDate,
      message,
    });

    try {
      await sendMail(name, email, phone, date, message);
      booking.emailSent = true; // mark email sent
    } catch (error) {
      console.error("Email sending failed:", error);
      booking.emailSent = false; // email failed
    }

    await booking.save(); // save booking with status
    return res.status(201).json({
      message: "Booking request created!",
      emailSent: booking.emailSent,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Booking request cannot be sent!" });
  }
};
