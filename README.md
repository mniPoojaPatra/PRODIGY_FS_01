# PRODIGY_FS_01
 Secure user authentication system with Node.js, Express, and SQLite. Includes login, registration, sessions, and role-based access.

---

# 🔐 User Authentication System (Node.js + Express + SQLite)

A secure and beginner-friendly **authentication system** built with **Node.js, Express, and SQLite**.
This project allows users to **register, log in, and access protected routes**, with **password hashing, session management, and role-based access control**.

## ✨ Features

* ✅ User Registration & Login
* ✅ Secure Password Hashing (bcrypt)
* ✅ Session Management (express-session)
* ✅ Protected Routes (only logged-in users can access)
* ✅ Role-Based Access Control (Admin / User)
* ✅ Simple & responsive frontend (HTML + CSS)

## 📂 Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** SQLite3
* **Authentication:** bcrypt, express-session
* **Frontend:** HTML, CSS

## 🚀 Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/user-auth-system.git
   cd user-auth-system
   ```
2. Install dependencies:

   ```bash
   npm install
   ```
3. Start the server:

   ```bash
   node server.js
   ```
4. Open in browser:
   👉 `http://localhost:3000`

## 🛡 Security

* Passwords are **hashed** before storing in the database.
* Sessions are securely managed using cookies.
* Role-based access ensures only admins can access admin pages.
  
