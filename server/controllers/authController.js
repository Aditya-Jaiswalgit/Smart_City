const db = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ message: "Access token required" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      console.error("JWT verification error:", err.message);
      return res
        .status(403)
        .json({ message: "Invalid or expired token", error: err.message });
    }
    req.user = user;
    next();
  });
}

async function signup(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const trimmedPassword = password.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const [existing] = await db
      .promise()
      .query("SELECT * FROM users WHERE email=?", [email]);

    if (existing.length) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(trimmedPassword, 10);
    const [result] = await db
      .promise()
      .query("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", [
        name,
        email,
        hashedPassword,
      ]);

    const userId = result.insertId;
    const token = jwt.sign({ userId, email }, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });

    res.status(201).json({
      message: "Signup successful!",
      token,
      userId,
      name: name,
      email: email,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const [result] = await db
      .promise()
      .query("SELECT id, email, password FROM users WHERE email=?", [email]);

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = result[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.status(200).json({
      message: "Login successful!",
      token,
      userId: user.id,
      email: user.email,
    });
  } catch (err) {
    console.error("Error logging in:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

async function complaint(req, res) {
  try {
    const { category, subject, description } = req.body;
    const userId = req.user.userId; // Get userId from authenticated token

    if (!category || !subject || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }

    await db
      .promise()
      .query(
        "INSERT INTO complaint (user_id, category, subject, description) VALUES (?, ?, ?, ?)",
        [userId, category, subject, description]
      );

    res.status(201).json({ message: "Complaint submitted successfully!" });
  } catch (err) {
    console.error("Error submitting complaint:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

async function getComplaints(req, res) {
  try {
    const userId = req.user.userId; // Extracted from JWT via authenticateToken
    const [complaints] = await db
      .promise()
      .query("SELECT * FROM complaint WHERE user_id = ?", [userId]);

    res.status(200).json(complaints);
  } catch (err) {
    console.error("Error fetching complaints:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = { signup, login, complaint, getComplaints, authenticateToken };
