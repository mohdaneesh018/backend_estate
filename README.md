# 🏠 Real Estate Admin Panel - Backend

This is the backend of the Real Estate Admin Panel built using Node.js, Express, and MongoDB.

It provides APIs for:
- Fetching website content
- Updating website content
- Admin authentication

---

## 🚀 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- Dotenv

---

## 📡 API Endpoints

### Get Content
```
GET /api/content
```

### Update Content
```
PUT /api/content
```

### Admin Login
```
POST /api/auth/login
```

---

## ⚙️ Installation (Local Setup)

### 1️⃣ Go to backend folder

```
cd backend
```

### 2️⃣ Install dependencies

```
npm install
```

### 3️⃣ Create .env file

```
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

### 4️⃣ Start server

```
npm start
```

Server runs on:
```
http://localhost:3000
```

---

## 🗄 Database Structure

The Content Model includes:

- Hero Section
- Project Overview
- Amenities
- Nearby Connectivity
- About Section
- FAQ Section
- Construction Status

---

## 🌍 Deployment

Frontend Live URL:
https://real-estate-admin-assignments.vercel.app/

Backend is connected with MongoDB Atlas.

Ensure:
- MongoDB Atlas connection is active
- Environment variables are set
- CORS is properly configured

---