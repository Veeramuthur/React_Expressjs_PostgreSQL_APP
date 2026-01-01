@echo off
REM Supplier Management - Setup Script for Windows

echo.
echo ==========================================
echo Supplier Management System - Setup Guide
echo ==========================================
echo.

REM Step 1: Database Setup
echo STEP 1: Setting up PostgreSQL Database
echo ------------------------------------------
echo.
echo Copy and paste these commands in PostgreSQL command prompt:
echo.
echo   CREATE DATABASE ecom_db;
echo.
echo Press any key when database is created...
pause

REM Step 2: Backend Setup
echo.
echo STEP 2: Setting up Backend
echo ------------------------------------------
echo.
echo Opening backend directory and installing dependencies...
echo.
cd backend
echo Installing npm packages...
call npm install
echo.

REM Step 3: Configure Backend
echo.
echo STEP 3: Configure Backend Environment
echo ------------------------------------------
echo.
echo Copying environment configuration file...
copy .env.example .env
echo.
echo Edit .env if needed (defaults should work)
echo.
pause

REM Step 4: Display Backend Start Instructions
echo.
echo STEP 4: Starting Backend Server
echo ------------------------------------------
echo.
echo Run this command to start backend:
echo.
echo   npm run dev
echo.
echo Backend will start on http://localhost:5000
echo.
echo IMPORTANT: OPEN A NEW COMMAND PROMPT for Step 5!
echo Press any key to exit...
pause

REM Step 5: Display Frontend Instructions
echo.
echo STEP 5: Starting Frontend
echo ------------------------------------------
echo.
echo In a NEW command prompt, run:
echo.
echo   npm run dev
echo.
echo Frontend will start on http://localhost:5173
echo.
echo.
echo ==========================================
echo SETUP COMPLETE!
echo ==========================================
echo.
echo Your system is now running:
echo - Backend:  http://localhost:5000
echo - Frontend: http://localhost:5173
echo.
echo Navigate to the Supplier Management page to test!
echo.
pause
