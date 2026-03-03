@echo off
echo ========================================
echo Pushing Mental Health Platform to GitHub
echo ========================================
echo.

cd /d "%~dp0"

echo Initializing Git repository...
git init

echo Adding all files...
git add .

echo Committing files...
git commit -m "Mental Health Support Platform - Complete Frontend Project"

echo Adding remote repository...
git remote add origin https://github.com/mohanburla3066/HEALTHCARE.git

echo Pushing to GitHub...
git branch -M main
git push -u origin main --force

echo.
echo ========================================
echo Push Complete!
echo ========================================
pause
