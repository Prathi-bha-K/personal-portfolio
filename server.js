require("dotenv").config();

const express = require("express");
const path = require("path");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

let db = null;

async function connectDatabase() {
  if (!process.env.MONGODB_URI) {
    console.warn("MONGODB_URI is not set. The site will run, but database features are disabled.");
    return;
  }

  const client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();
  db = client.db(process.env.DB_NAME || "portfolio_db");
  console.log("Connected to MongoDB.");
}

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    database: db ? "connected" : "not-configured"
  });
});

// Project data is kept in this starter file so the portfolio works immediately.
// You can later move these records into MongoDB if your internship requires it.
const projects = [
  {
    title: "Personal Portfolio Website",
    category: "Web Development",
    description: "A responsive portfolio website to introduce myself, present my skills and share my learning projects.",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "In progress"
  },
  {
    title: "Java Practice Programs",
    category: "Programming",
    description: "A collection of beginner-friendly Java programs covering conditions, loops, arrays, recursion and object-oriented concepts.",
    tags: ["Java", "OOP"],
    status: "Learning"
  },
  {
    title: "Data Structures Practice",
    category: "Computer Science",
    description: "Practice implementations and problem-solving exercises based on fundamental data structures.",
    tags: ["Data Structures", "Problem Solving"],
    status: "Learning"
  }
];

app.get("/api/projects", async (req, res) => {
  try {
    if (db) {
      const savedProjects = await db.collection("projects").find({ visible: { $ne: false } }).toArray();
      if (savedProjects.length) return res.json(savedProjects);
    }
    res.json(projects);
  } catch (error) {
    console.error("Projects error:", error.message);
    res.status(500).json({ message: "Unable to load projects right now." });
  }
});

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body || {};

  if (
    typeof name !== "string" || name.trim().length < 2 || name.trim().length > 80 ||
    typeof email !== "string" || email.trim().length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    typeof message !== "string" || message.trim().length < 10 || message.trim().length > 2000
  ) {
    return res.status(400).json({ message: "Please enter a valid name, email address and message (at least 10 characters)." });
  }

  if (!db) {
    return res.status(503).json({
      message: "The contact service is not connected to its database yet. Please try again later or contact me through the social links."
    });
  }

  try {
    await db.collection("messages").insertOne({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      createdAt: new Date()
    });
    res.status(201).json({ message: "Thanks! Your message has been received." });
  } catch (error) {
    console.error("Contact form error:", error.message);
    res.status(500).json({ message: "Something went wrong. Please try again later." });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

connectDatabase()
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    console.warn("The website will still start, but contact form storage will not work until MongoDB is configured.");
  })
  .finally(() => {
    app.listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`));
  });
