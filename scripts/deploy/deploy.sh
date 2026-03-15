#!/bin/bash

# Deployment script for COSMORA

echo "Deploying COSMORA..."

# Build frontend
cd frontend
npm run build
cd ..

# Deploy backend
# Add your deployment commands here

echo "Deployment complete!"