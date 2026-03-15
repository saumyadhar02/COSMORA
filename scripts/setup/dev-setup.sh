#!/bin/bash

# Setup script for COSMORA development environment

echo "Setting up COSMORA development environment..."

# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..

# Install backend dependencies
cd backend
npm install
cd ..

# Create .env file for backend
if [ ! -f backend/.env ]; then
  cp backend/.env.example backend/.env
  echo "Created backend/.env file. Please edit it with your configuration."
fi

echo "Setup complete! Run 'npm run dev' to start development servers."