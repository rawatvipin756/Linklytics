# 🔗 Linklytics – URL Shortener & Analytics

Linklytics is a full-stack URL shortener application that allows users to create short URLs, manage their links, and track link performance through an analytics dashboard.

Built using the MERN stack, it provides secure authentication, URL management, and click-tracking functionality through a clean and responsive interface.

## 🚀 Live Demo

- **Frontend:** https://linklytics-seven.vercel.app/
- **Backend:** https://linklytics-qqbz.onrender.com

## ✨ Features

- **URL Shortening:** Convert long URLs into short, shareable links.
- **User Authentication:** Secure signup and login using JWT.
- **Dashboard:** View and manage all created URLs in one place.
- **Click Tracking:** Track the total number of clicks on each short URL.
- **Analytics Dashboard:** View click statistics, recent activity, and click trends.
- **Date Filters:** Analyze link performance over the last 7 or 30 days.
- **URL Management:** Copy, search, sort, and delete shortened URLs.
- **Responsive Design:** Works across desktop and mobile devices.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Tailwind CSS
- Axios
- React Router DOM
- Recharts
- React Toastify

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt.js

**Tools & Deployment**
- Git & GitHub
- Postman
- Vercel (Frontend)
- Render (Backend)
- MongoDB Atlas (Database)

## 📂 Project Structure

```text
Linklytics/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Url.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/rawatvipin756/Linklytics.git
cd Linklytics
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret key used for JWT authentication |

**Note:** Never commit your `.env` file or expose your database credentials and JWT secret.

## 📊 Analytics

Linklytics provides an analytics dashboard for each shortened URL, including:

- Total clicks
- Clicks today
- Clicks in the last 7 days
- Clicks in the last 30 days
- Recent click activity
- Click trends displayed using charts

## 🔮 Future Improvements

- QR code generation for shortened URLs
- Export analytics reports
- Advanced link expiration settings
- More detailed traffic insights

## 👨‍💻 Author

**Vipin Singh Rawat**

- GitHub: [@rawatvipin756](https://github.com/rawatvipin756)
- LinkedIn: [Vipin Singh Rawat](https://www.linkedin.com/in/vipin-singh-rawat-287243378/)

---

⭐ If you find this project useful, consider giving it a star!
