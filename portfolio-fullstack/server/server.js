
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { Resend } = require("resend");

const app = express();

app.use(cors());
app.use(express.json({ limit: "100kb" }));

// Resend email configuration
const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) =>
    console.error("MongoDB connection error:", err.message)
  );

// Message database model
const Message = mongoose.model(
  "Message",
  new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    createdAt: { type: Date, default: Date.now },
  })
);

// Backend test route
app.get("/", (req, res) => {
  res.send("Portfolio Backend API is Running Successfully!");
});

// Contact form API
app.post("/api/contact", async (req, res) => {
  const name = (req.body.name || "").trim();
  const email = (req.body.email || "").trim();
  const message = (req.body.message || "").trim();

  // Validate input
  if (
    name.length < 2 ||
    !/^\S+@\S+\.\S+$/.test(email) ||
    message.length < 10
  ) {
    return res.status(400).json({ error: "Invalid input" });
  }

  try {
    // Save message in MongoDB
    await Message.create({ name, email, message });

    // Check Resend configuration
    if (!resend || !process.env.NOTIFY_TO) {
      console.error("Resend environment variables are missing");

      return res.status(500).json({
        error: "Message saved, but email configuration is missing."
      });
    }

    // Send notification using Resend
    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [process.env.NOTIFY_TO],
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    });

    if (error) {
      console.error("Resend email error:", error);

      return res.status(502).json({
        error: "Message saved, but email notification failed."
      });
    }

    console.log("Email sent successfully:", data.id);

    return res.json({
      ok: true,
      message: "Your message was sent successfully."
    });

  } catch (err) {
    console.error("Contact route error:", err);

    return res.status(500).json({
      error: "Server error"
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
