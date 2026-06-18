const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const User = require("./models/user");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log("MongoDB Connection Failed:", error);
  });

// Home Route
app.get("/", (req, res) => {
  res.send("Backend Server Running");
});

//
// REGISTER API
//
app.post("/api/register", async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    // Validation
    if (!fullname || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Check Existing User
    const existinguser = await User.findOne({ email });

    if (existinguser) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    // Hash Password
    const hashedpassword = await bcrypt.hash(password, 10);

    // Create User
    const newUser = new User({
      fullname,
      email,
      password: hashedpassword,
    });

    await newUser.save();

    res.status(201).json({
      message: "Registration successful",
    });
  } catch (error) {
    res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
});

//
// LOGIN API
//
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and Password are required",
      });
    }

    // Check User
    const existinguser = await User.findOne({ email });

    if (!existinguser) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // Compare Password
    const match = await bcrypt.compare(
      password,
      existinguser.password
    );

    if (!match) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // Generate JWT Token
    const token = jwt.sign(
      {
        id: existinguser._id,
        email: existinguser.email,
      },
      process.env.JWT,
      {
        expiresIn: "1d",
      }
    );

    // Success Response
    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: existinguser._id,
        fullname: existinguser.fullname,
        email: existinguser.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Login failed",
      error: error.message,
    });
  }
});

// Start Server
app.listen(process.env.PORT, () => {
  console.log(
    `Server running on port ${process.env.PORT}`
  );
});