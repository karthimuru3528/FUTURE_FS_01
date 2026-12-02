# Full Stack Portfolio (React + Node + MongoDB)

## Run locally (VS Code)
Open this folder in VS Code, then use two terminals.

Terminal 1 (backend):
  cd server
  copy .env.example to .env and fill in values (Gmail needs an App Password)
  npm install
  npm run dev          # http://localhost:5000

Terminal 2 (frontend):
  cd client
  copy .env.example to .env   (VITE_API_URL=http://localhost:5000/api/contact)
  npm install
  npm run dev          # http://localhost:5173

Edit client/src/data.js and client/index.html with your own details.

## Deploy
- Backend: Render or Railway. Root directory "server", start command "npm start", add the .env values as environment variables. Use a free MongoDB Atlas URI for MONGO_URI.
- Frontend: Netlify or Vercel. Root directory "client", build command "npm run build", publish directory "dist". Set VITE_API_URL to your deployed backend URL + /api/contact.
