#!/bin/bash

echo "Starting Smart Scheduler Application..."
echo

echo "Installing backend dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "Error installing backend dependencies"
    exit 1
fi

echo
echo "Installing frontend dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "Error installing frontend dependencies"
    exit 1
fi
cd ..

echo
echo "Starting backend server in background..."
npm start &
BACKEND_PID=$!

echo
echo "Waiting 3 seconds for backend to start..."
sleep 3

echo
echo "Starting frontend development server..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo
echo "Smart Scheduler is starting up!"
echo "Backend: http://localhost:3000"
echo "Frontend: http://localhost:3001"
echo
echo "Press Ctrl+C to stop both servers"

# Wait for user interrupt
trap 'kill $BACKEND_PID $FRONTEND_PID; exit' INT
wait
