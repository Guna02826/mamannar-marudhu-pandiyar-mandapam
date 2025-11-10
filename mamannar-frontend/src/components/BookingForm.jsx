import { useState } from "react";
import axios from "axios";

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  });
  const [status, setStatus] = useState(null);
  const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // --- Validation ---
    if (!form.name.trim()) {
      return setStatus({ error: "Name is required." });
    }
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
      return setStatus({ error: "Valid email is required." });
    }
    if (!form.phone.trim() || !/^\+?\d{7,15}$/.test(form.phone)) {
      return setStatus({ error: "Valid phone number is required." });
    }
    if (!form.date) {
      return setStatus({ error: "Please select a date." });
    }

    setStatus({ loading: true });

    try {
      const res = await axios.post(`${API}/bookings/`, form);
      if (res.status === 201 || res.data?.success) {
        setStatus({
          success:
            res.data.message || "Booking request submitted successfully!",
        });
        setForm({ name: "", email: "", phone: "", date: "", message: "" });
        setTimeout(() => setStatus(null), 5000);
      } else {
        setStatus({ error: "Unexpected response. Please try again later." });
      }
    } catch (err) {
      console.error(err);
      setStatus({
        error: err.response?.data?.message || "Failed to submit booking.",
      });
    }
  };

  return (
    <section
      id="booking"
      className="py-24 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-10 border border-gray-100">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
            Book Your Event
          </h2>
          <p className="text-center text-gray-500 mb-8">
            Fill in your details and we’ll get back to you shortly!
          </p>

          {status?.success && (
            <div className="text-green-600 text-center font-medium mb-4 animate-fade-in">
              {status.success}
            </div>
          )}
          {status?.error && (
            <div className="text-red-600 text-center font-medium mb-4 animate-fade-in">
              {status.error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-5 text-gray-700"
          >
            <input
              className="input border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
              name="name"
              placeholder="Full name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              className="input border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
              name="email"
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              className="input border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
              name="phone"
              type="tel"
              placeholder="Phone number"
              value={form.phone}
              onChange={handleChange}
              required
            />
            <input
              className="input border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              required
            />
            <textarea
              className="input border border-gray-300 rounded-lg px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none"
              name="message"
              rows="4"
              placeholder="Message / Requirements"
              value={form.message}
              onChange={handleChange}
            />

            <button
              type="submit"
              disabled={status?.loading}
              className="mt-4 relative bg-primary text-black font-semibold px-7 py-3 rounded-lg 
             shadow-[0_4px_8px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_12px_rgba(0,0,0,0.25)] 
             before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-white/50 before:rounded-t-lg
             hover:-translate-y-0.5 transition-all duration-200 
             disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status?.loading ? "Submitting..." : "Submit Booking"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
