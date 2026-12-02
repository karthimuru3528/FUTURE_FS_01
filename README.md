# 🚀 Full Stack Personal Portfolio Website

A modern, responsive, and dynamic personal portfolio website built using **React.js, Node.js, Express.js, and MongoDB**. This portfolio showcases my professional profile, technical skills, resume, projects, and blog posts, with a fully functional contact form.

## 🌐 Project Overview

This project is designed to establish a professional online presence where recruiters, clients, and developers can explore my work, learn about my skills, and contact me directly.

The application combines a React frontend with an Express backend, MongoDB database integration, and Gmail email notifications.

## ✨ Features

- **Home Page** – Professional introduction and profile overview.
- **About Section** – Personal information and professional summary.
- **Skills Section** – Display of technical skills.
- **Resume Section** – Professional experience and educational details.
- **Projects Section** – Showcase of completed projects.
- **Blog Section** – Share articles and development experiences.
- **Contact Form** – Users can send messages directly through the website.
- **MongoDB Integration** – Automatically stores contact messages.
- **Email Notifications** – Sends contact form notifications through Gmail.
- **Responsive Design** – Clean interface for different screen sizes.
- **SEO Support** – Dynamic page titles and descriptions.

## 🛠️ Technologies Used

| Frontend | Backend | Database & Tools |
|---|---|---|
| React.js | Node.js | MongoDB |
| HTML5 | Express.js | Mongoose |
| CSS3 | Nodemailer | Git & GitHub |
| JavaScript | REST API | Vite |
| React Router | CORS | Gmail SMTP |

## 📂 Project Structure


portfolio-fullstack/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sections.jsx
│   │   │   └── Contact.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   └── Blog.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── data.js
│   │   ├── hooks.js
│   │   └── styles.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md

## ⚙️ Installation and Setup

### 1. Clone the Repository


git clone 


### 2. Open the Project


cd portfolio-fullstack


Open the project folder in Visual Studio Code.

### 3. Backend Setup

Open a terminal:


cd server
npm install

Create a `.env` file inside the `server` folder using `.env.example`.

Configure the following environment variables:

PORT=5000
MONGO_URI=your_mongodb_connection_string
SMTP_USER=your_gmail@gmail.com
SMTP_PASS=your_gmail_app_password
NOTIFY_TO=your_gmail@gmail.com

**Note:** Configure MongoDB Atlas or a local MongoDB database. For Gmail notifications, use a Google App Password with 2-Step Verification enabled.

Start the backend:


npm run dev


Backend URL: `http://localhost:5000`

### 4. Frontend Setup

Open a second terminal:


cd client
npm install


Create a `.env` file inside the `client` folder:


VITE_API_URL=http://localhost:5000/api/contact

Start the frontend:


npm run dev


Frontend URL: `http://localhost:5173`

### 5. Open the Website

Visit:

`http://localhost:5173`

Your portfolio website should now be running locally.

## 🔗 API Endpoint

### Contact Form

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/contact` | Submit a contact message |

**Request Body:**


{
  "name": "Test User",
  "email": "test@example.com",
  "message": "Hello! I would like to connect with you."
}

**Successful Response:**


{
  "ok": true
}


The backend validates the submitted information, stores the message in MongoDB, and sends an email notification.

## 🧪 Testing

The following functionalities have been tested successfully:

- Frontend website loading.
- Backend API connectivity.
- Contact form submission.
- Contact message storage in MongoDB.
- Gmail email notifications.

## 🚀 Deployment

The project can be deployed using:

- **Frontend:** Netlify or Vercel.
- **Backend:** Render or Railway.
- **Database:** MongoDB Atlas.

For deployment, configure the environment variables in the hosting platforms.

**Frontend build command:**


npm run build

**Publish directory:** `dist`

**Backend start command:**


npm start


Update `VITE_API_URL` with your deployed backend contact API URL.

## Website link

[web link](https://future-fs-01-1-zjwj.onrender.com/)


## Demo Video

[Demo video]()


## 🔒 Security

- Environment variables are used for sensitive credentials.
- `.env` files should never be committed to GitHub.
- Contact form inputs are validated on the frontend and backend.
- Gmail App Passwords are used instead of regular account passwords.

## 👨‍💻 Author

**Karthikeyan M**

- GitHub: https://github.com/karthimuru3528
- LinkedIn: https://www.linkedin.com/in/karthikeyan-m-094219404?utm_source=share_via&utm_content=profile&utm_medium=member_android

## 📄 License

This project is open-source and available under the [MIT License](https://opensource.org/licenses/MIT).

---

⭐ If you find this project interesting, consider giving it a star!

**Built with ❤️ using React.js, Node.js, Express.js, and MongoDB.**