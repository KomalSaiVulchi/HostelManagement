# Hostel Management System

A full-stack web application for managing hostel allocations, rooms, and users. Built with React (frontend), Node.js/Express (backend), and MongoDB (database).

## Features

- **User Authentication**: Register, login, and JWT-based session management
- **Admin Dashboard**: Manage users, rooms, and allocations
- **Student Dashboard**: View room allocation and available rooms
- **Room Management**: Add, edit, and delete rooms
- **Allocation Management**: Assign rooms to students, view allocations
- **Responsive UI**: Built with Tailwind CSS

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Authentication**: JWT

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm
- MongoDB (local or Atlas)

### Installation
1. **Clone the repository**
   ```bash
   git clone https://github.com/KomalSaiVulchi/HostelManagement.git
   cd HostelManagement
   ```
2. **Install dependencies**
   ```bash
   npm install
   cd server && npm install && cd ..
   ```
3. **Configure environment variables**
   
   **Frontend environment** (create in root directory):
   ```bash
   # .env.local
   VITE_API_BASE_URL=http://localhost:5001
   ```
   
   **Backend environment** (create in server/ directory):
   ```bash
   # server/.env
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/hostel_management
   JWT_SECRET=your_super_secure_jwt_secret
   PORT=5001
   NODE_ENV=development
   ```

### Running the App
1. **Start MongoDB** (if running locally)
2. **Start development servers**
   ```bash
   npm run dev
   ```
   - Frontend: [http://localhost:5173](http://localhost:5173) (or next available port)
   - Backend: [http://localhost:5001](http://localhost:5001)

## Project Structure
```
HostelManagement/
├── server/              # Backend (Node.js/Express)
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── .env             # Server environment variables
│   └── server.js        # Main server file
├── src/                 # Frontend (React)
│   ├── components/      # React components
│   │   ├── admin/       # Admin dashboard components
│   │   ├── auth/        # Authentication components
│   │   ├── layout/      # Layout components
│   │   └── student/     # Student dashboard components
│   ├── contexts/        # React context providers
│   ├── config/          # Configuration files
│   │   └── api.js       # API configuration
│   └── main.jsx         # Entry point
├── .env.local           # Frontend environment variables (local)
├── .env.production      # Frontend environment variables (production)
├── vercel.json          # Vercel deployment configuration
├── DEPLOYMENT.md        # Deployment guide
└── README.md            # Project documentation
```

## Usage
- **Admin**: Log in to manage users, rooms, and allocations
- **Student**: Register and view your room allocation

## Deployment

This project is configured for easy deployment on Vercel.

### Live Demo
- **Frontend**: [Get URL from your Vercel dashboard - see FRONTEND_URL.md]
- **Backend API**: https://hostel-management-brown.vercel.app

### Deploy Your Own
1. Fork this repository
2. Set up environment variables in Vercel dashboard:
   - `VITE_API_BASE_URL`: Your backend URL
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: A secure random string
3. Deploy to Vercel

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

## Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

