#!/bin/bash

echo "🚀 Starting Internhub Development Environment..."

# Function to kill process running on a specific port
kill_port() {
    local port=$1
    local pid=$(lsof -ti:$port)
    if [ ! -z "$pid" ]; then
        echo "🔄 Stopping process on port $port (PID: $pid)"
        kill -9 $pid
        sleep 1
    fi
}

# Kill existing processes
kill_port 5000  # Backend
kill_port 5173  # Frontend

echo "📁 Starting Backend Server..."
cd backend
npm start &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

echo "🎨 Starting Frontend Development Server..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Development servers started!"
echo "🔗 Backend API: http://localhost:5000/api"
echo "🔗 Frontend: http://localhost:5173"
echo "🔗 Health Check: http://localhost:5000/api/health"
echo ""
echo "Press Ctrl+C to stop both servers"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Shutting down development servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    kill_port 5000
    kill_port 5173
    echo "✅ All servers stopped."
    exit 0
}

# Trap SIGINT (Ctrl+C) and call cleanup
trap cleanup SIGINT

# Wait for background processes
wait