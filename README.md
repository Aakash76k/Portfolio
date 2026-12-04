# 🚀 My Portfolio — MERN Stack

A modern, responsive portfolio website built using the MERN stack, featuring an admin dashboard, authentication, and project management.

## ✨ Features

- Responsive portfolio website
- Admin login with JWT authentication
- Protected dashboard routes
- Manage portfolio projects
- REST API using Node.js and Express.js
- MongoDB database integration
- React + Vite frontend

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS / Tailwind CSS (where used)

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

## 📸 Screenshots

### Home Page
![Home Page](./my-portfolio/screenshots/home.png)

### About Page
![About](./my-portfolio//screenshots/about.png)

### Project
![Project](./my-portfolio/screenshots/project.png)

### Hire
![Hire](./my-portfolio/screenshots/hire.png)


### Admin Pannel
![Admin](./my-portfolio/screenshots/adminpannel.png)

## 📂 Project Structure

```text
my-portfolio/
├── client/       # React frontend
├── server/       # Express backend
├── screenshots/  # Project screenshots
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd my-portfolio
```

### 2. Setup the frontend

```bash
cd client
npm install
npm run dev
```

### 3. Setup the backend

Open another terminal:

```bash
cd server
npm install
npm run dev
```

Create a `.env` file inside the `server` folder and configure your environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use the actual variable names required by your backend code. Never commit your `.env` file or real credentials.

## 🔐 Security

- Environment variables are stored in `.env`.
- Admin routes use authentication middleware.
- Keep database credentials and JWT secrets private.

## 👨‍💻 Author

**Aakash**

Full Stack Developer | MERN Stack | Gen AI

---

⭐ If you find this project useful, consider giving it a star!
