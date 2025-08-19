require("dotenv").config();
const express = require("express");
const session = require("express-session");
const SQLiteStore = require("connect-sqlite3")(session);
const bcrypt = require("bcrypt");
const path = require("path");
const db = require("./db");

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session config
app.use(
  session({
    store: new SQLiteStore(),
    secret: process.env.SESSION_SECRET || "supersecretkey123",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 }, // 1 hour
  })
);

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// --- Middlewares ---
function isAuthenticated(req, res, next) {
  if (req.session.user) return next();
  res.redirect("/login");
}

// --- Routes ---

// Landing page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Register page
app.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "register.html"));
});

// Login page
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

// Register handler
app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.send("⚠ All fields are required. <a href='/register'>Try again</a>");

  try {
    const hashed = await bcrypt.hash(password, 10);
    db.run(
      "INSERT INTO users (username, password) VALUES (?, ?)",
      [username, hashed],
      function (err) {
        if (err) return res.send("⚠ User already exists. <a href='/register'>Try again</a>");
        res.send("✅ Registration successful! <a href='/login'>Login here</a>");
      }
    );
  } catch (err) {
    console.error(err);
    res.send("⚠ Server error. <a href='/register'>Try again</a>");
  }
});

// Login handler
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.get("SELECT * FROM users WHERE username = ?", [username], async (err, user) => {
    if (err || !user) return res.send("⚠ Invalid username or password. <a href='/login'>Try again</a>");

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.send("⚠ Invalid username or password. <a href='/login'>Try again</a>");

    req.session.user = { id: user.id, username: user.username, role: user.role };
    res.redirect("/dashboard");
  });
});

// Dashboard (protected)
app.get("/dashboard", isAuthenticated, (req, res) => {
  res.sendFile(path.join(__dirname, "public", "dashboard.html"));
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.send("✅ You have been logged out. <a href='/'>Go Home</a>");
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
