# Karthikeyan M | Full Stack Developer Portfolio

A modern, responsive personal portfolio website built to showcase my skills, education, internship experience, projects, and professional journey as a Full Stack Developer.

🌐 **Live Website:** [View My Portfolio](https://future-fs-01-1-zjwj.onrender.com/)

💻 **GitHub Repository:** [FUTURE_FS_01](https://github.com/karthimuru3528/FUTURE_FS_01.git)

---

## 📌 About the Project

This portfolio website presents my professional profile and development work in a clean, interactive, and responsive design.

It includes a frontend built with React and Vite, along with an Express.js backend that handles contact form submissions, stores messages in MongoDB, and sends email notifications using Resend.

The website is designed to provide recruiters, developers, and potential collaborators with an easy way to explore my work and contact me.

## ✨ Features

- **Modern UI Design:** Attractive dark theme with purple and pink gradients.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Hero Section:** Professional introduction with profile photo and social links.
- **About & Skills:** Displays my technical skills and personal introduction.
- **Resume Section:** Showcases education, experience, and certifications.
- **Downloadable Resume:** Allows visitors to download my resume in PDF format.
- **Projects Showcase:** Displays projects with descriptions, technologies, and links.
- **Project Filtering:** Filter projects by development category.
- **Contact Form:** Allows visitors to send messages through the website.
- **MongoDB Integration:** Stores submitted contact messages.
- **Email Notifications:** Sends contact form notifications using Resend.
- **Blog Section:** Displays development-related articles and learning experiences.
- **Scroll Animations:** Smooth reveal effects while navigating the website.
- **Mobile Navigation:** Compact responsive navigation menu.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Resend API
- CORS
- dotenv

### Deployment & Tools
- Git and GitHub
- Render
- MongoDB Atlas
- VS Code

## 📸 Screenshots

Add your actual website screenshots to a folder named `screenshots` in the root project directory.

Suggested screenshots:

| Screenshot | File |
|---|---|
| Desktop homepage | `screenshots/homepage.png` |
| About and skills | `screenshots/about.png` |
| Projects section | `screenshots/projects.png` |
| Contact section | `screenshots/contact.png` |
| Mobile view | `screenshots/mobile.png` |

Once you add the images, display them below:

### Homepage
![Portfolio Homepage](screenshots/homepage.png)

### About and Skills
![About and Skills](screenshots/about.png)

### Projects
![Projects](screenshots/projects.png)

### Contact
![Contact](screenshots/contact.png)

### Mobile Responsive View
![Mobile View](screenshots/mobile.png)

## 📂 Project Structure


FUTURE_FS_01/
│
├── client/
│   ├── public/
│   │   ├── profile.jpg
│   │   ├── resume.pdf
│   │   └── _redirects
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sections.jsx
│   │   │   └── Contact.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   └── Blog.jsx
│   │   │
│   │   ├── hooks/
│   │   │   └── useReveal.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── data.js
│   │   ├── hooks.js
│   │   └── styles.css
│   │
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
├── server/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md


## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository


git clone https://github.com/karthimuru3528/FUTURE_FS_01.git


### 2. Navigate to the Project


cd FUTURE_FS_01


### 3. Setup the Frontend


cd client
npm install


Create a `.env` file inside the `client` folder:


VITE_API_URL=http://localhost:5000/api/contact


Start the frontend:


npm run dev


The frontend will run at:


http://localhost:5173


### 4. Setup the Backend

Open another terminal:


cd server
npm install


Create a `.env` file inside the `server` folder:


PORT=5000
MONGO_URI=your_mongodb_connection_string
RESEND_API_KEY=your_resend_api_key
NOTIFY_TO=your_email_address


Replace the example values with your actual credentials.

Start the backend:

npm start

The backend will run at:


http://localhost:5000

### 5. Configure MongoDB

- Create a MongoDB Atlas account.
- Create a database and obtain its connection string.
- Add the connection string to `MONGO_URI`.
- Configure the necessary network access permissions.

### 6. Configure Email Notifications

- Create a Resend account.
- Generate an API key.
- Add it to `RESEND_API_KEY`.
- Configure your notification email using `NOTIFY_TO`.

**Important:** Never upload your actual `.env` files, database credentials, or API keys to GitHub.

## 🚀 Deployment

The project is deployed using Render.

| Component | Platform |
|---|---|
| Frontend | Render Static Site |
| Backend | Render Web Service |
| Database | MongoDB Atlas |
| Email Service | Resend |

**Live Portfolio:**  
[Website Link](https://future-fs-01-1-zjwj.onrender.com/)

## Demo Video

[Demo Video]()


## 🎯 Project Objectives

- Build a professional online developer portfolio.
- Demonstrate practical frontend and backend development skills.
- Integrate a database with a real-world application.
- Implement a working contact form with email notifications.
- Create a responsive user experience across different devices.
- Deploy a full-stack application online.

## 👨‍💻 Author

**Karthikeyan M**

2nd year Artificial Intelligence and Data Science Student
Full Stack Developer

- GitHub: [@karthimuru3528](https://github.com/karthimuru3528)
- Portfolio: [Visit Website](https://future-fs-01-1-zjwj.onrender.com/)

---

⭐ If you find this project interesting, feel free to explore the repository and connect with me!

**Built with passion and continuous learning.**