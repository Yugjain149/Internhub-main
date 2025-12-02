# Internhub - Development Setup & Troubleshooting

## Quick Start

1. **Start both servers**:
   ```bash
   ./start-dev.sh
   ```

2. **Or start manually**:
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm start
   
   # Terminal 2 - Frontend  
   cd frontend
   npm run dev
   ```

## URLs
- 🎨 **Frontend**: http://localhost:5173
- 🔗 **Backend API**: http://localhost:5000/api
- 💚 **Health Check**: http://localhost:5000/api/health

## Common Issues & Solutions

### ❌ 404 Errors on API Calls
**Problem**: `Failed to load resource: the server responded with a status of 404 (Not Found)`
**Solution**: Make sure the backend server is running on port 5000
```bash
cd backend && npm start
```

### ❌ 401 Unauthorized Errors
**Problem**: `Failed to load resource: the server responded with a status of 401 (Unauthorized)`
**Solutions**: 
1. Login again - JWT tokens expire after 24 hours
2. Clear browser localStorage and login again
3. Check if the token is being sent in API requests

### ❌ Font Loading Issues
**Problem**: `Failed to load resource: net::ERR_INTERNET_DISCONNECTED` for Google Fonts
**Solution**: The app now has fallback fonts configured. If you're offline, system fonts will be used.

### ❌ Server Connection Issues
**Problem**: `Failed to connect to localhost port 5000`
**Solutions**:
1. Make sure backend server is running
2. Check if port 5000 is already in use: `netstat -tulnp | grep :5000`
3. Restart the backend server

### ❌ MongoDB Connection Issues
**Problem**: Database connection errors
**Solutions**:
1. Make sure MongoDB is running locally
2. Check the connection string in `.env`: `MONGODB_URI=mongodb://localhost:27017/intern-hub`
3. Install MongoDB if not installed

## Development Notes

### JWT Token Expiration
- Tokens now expire after 24 hours (was 10 minutes)
- If you get 401 errors, try logging in again

### API Endpoints
- **Resume APIs**: `/api/resume`
  - GET `/api/resume` - Get user's resume
  - POST `/api/resume` - Save/update resume
  - DELETE `/api/resume` - Delete resume
  - POST `/api/resume/upload-image` - Upload profile image

### Environment Variables
- Backend: `.env` file in `backend/` folder
- Frontend: `.env` file in `frontend/` folder

## Project Structure
```
Internhub/
├── backend/          # Express.js API server
├── frontend/         # React + TypeScript + Vite
└── start-dev.sh      # Development startup script
```

## Debugging Tips
1. Open browser DevTools (F12) to see network errors
2. Check backend terminal for server logs
3. Use the health endpoint to verify server status
4. Check browser localStorage for authentication tokens

## Need Help?
- Check server logs in the terminal
- Verify both servers are running on correct ports
- Clear browser cache and localStorage if authentication issues persist