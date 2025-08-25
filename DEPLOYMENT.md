# Deployment Guide

## Environment Configuration

### Frontend Environment Variables
Create the following environment files in the root directory:

- `.env.production`: For production builds
- `.env.development`: For development builds  
- `.env.local`: For local development (overrides other env files)

Required variables:
```
VITE_API_BASE_URL=https://your-backend-url.vercel.app
```

### Backend Environment Variables
Create the following environment files in the `server/` directory:

- `server/.env`: For local development
- `server/.env.production`: For production deployment

Required variables:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name
JWT_SECRET=your-super-secret-jwt-key
PORT=5001
NODE_ENV=production
```

## Deployment Steps

### 1. Frontend Deployment (Vercel)
1. Build the project: `npm run build`
2. Deploy to Vercel with environment variables set

### 2. Backend Deployment (Vercel)
1. Ensure server environment variables are set in Vercel dashboard
2. Deploy using the vercel.json configuration

### 3. Environment Variables in Vercel Dashboard
Set these environment variables in your Vercel project settings:

#### For the backend:
- `MONGODB_URI`: Your MongoDB connection string
- `JWT_SECRET`: A secure random string
- `NODE_ENV`: production

#### For the frontend:
- `VITE_API_BASE_URL`: Your deployed backend URL

## Current Configuration
- Frontend URL: `https://hostel-management-gamma-dun.vercel.app`
- Backend URL: `https://hostel-management-brown.vercel.app`
- MongoDB URI: Already configured with your cluster
- All API endpoints updated to use environment-based URLs
