# SocialOrbit — Mini Social Post Application

A full-stack social media app built for the **3W Full Stack Internship Assignment**.  
Inspired by the TaskPlanet Social Feed UI.

## 🚀 Live Demo
- **Frontend:** https://mini-social-post-application-eight.vercel.app/
- **Backend:** https://socialorbit-api.onrender.com

---

## 🏗️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React.js + Vite + Material UI |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas (Mongoose) |
| Auth | JWT + bcryptjs |

---

## ✅ Features

- 🔐 Signup & Login with JWT Authentication  
- 📝 Create posts with **text, image, or both**  
- 🌐 Public feed showing all users' posts  
- ❤️ Like / Unlike posts (instant optimistic update)  
- 💬 Comment on posts (with username saved)  
- 📜 Infinite scroll pagination  
- 🦴 Skeleton loaders while fetching  
- 📱 Fully responsive (mobile-first)  

---

## 📁 Folder Structure

```
/
├── backend/          # Node.js + Express API
│   ├── controllers/
│   ├── models/       # User & Post (2 collections only)
│   ├── routes/
│   ├── middleware/
│   └── server.js
└── frontend/         # React + Vite app
    └── src/
        ├── components/
        ├── pages/
        ├── context/
        ├── services/
        └── utils/
```

---

## ⚙️ Local Setup

### Backend
```bash
cd backend
npm install
# Create .env (see .env.example)
node server.js
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### .env (Backend)
```
PORT=5000
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

---

## 📦 Deployment

- **Frontend** → Vercel (connect `/frontend` folder)
- **Backend** → Render (connect `/backend` folder)
- **Database** → MongoDB Atlas
