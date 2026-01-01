#!/bin/bash
# Supplier Management - Setup & Run Script

echo "=========================================="
echo "Supplier Management System - Setup Guide"
echo "=========================================="
echo ""

# Step 1: Database Setup
echo "STEP 1: Setting up PostgreSQL Database"
echo "----------------------------------------"
echo ""
echo "Run these commands in your PostgreSQL client:"
echo ""
echo "  psql -U postgres"
echo "  CREATE DATABASE ecom_db;"
echo "  \q"
echo ""
echo "Press Enter when database is created..."
read

# Step 2: Backend Setup
echo ""
echo "STEP 2: Setting up Backend"
echo "----------------------------------------"
echo ""
echo "Navigate to backend directory and install dependencies:"
echo ""
echo "  cd backend"
echo "  npm install"
echo ""
echo "Press Enter when dependencies are installed..."
read

# Step 3: Configure Backend
echo ""
echo "STEP 3: Configure Backend Environment"
echo "----------------------------------------"
echo ""
echo "Copy and update environment file:"
echo ""
echo "  cp .env.example .env"
echo ""
echo "Edit .env if needed (defaults usually work)"
echo ""
echo "Press Enter to continue..."
read

# Step 4: Start Backend
echo ""
echo "STEP 4: Starting Backend Server"
echo "----------------------------------------"
echo ""
echo "In the backend directory, run:"
echo ""
echo "  npm run dev"
echo ""
echo "Backend should start on http://localhost:5000"
echo ""
echo "Press Enter and then OPEN A NEW TERMINAL for the next step..."
read

# Step 5: Frontend Setup (in new terminal)
echo ""
echo "STEP 5: Starting Frontend"
echo "----------------------------------------"
echo ""
echo "In a new terminal, in the project root, run:"
echo ""
echo "  npm run dev"
echo ""
echo "Frontend should start on http://localhost:5173"
echo ""
echo "=========================================="
echo "SETUP COMPLETE!"
echo "=========================================="
echo ""
echo "Your system is now running:"
echo "- Backend: http://localhost:5000"
echo "- Frontend: http://localhost:5173"
echo ""
echo "Navigate to the Supplier Management page to test!"
echo ""
