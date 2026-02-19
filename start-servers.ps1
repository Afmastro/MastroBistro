#!/usr/bin/env pwsh
# Script para iniciar MastroBistro (Frontend + Backend)

Write-Host "================================" -ForegroundColor Green
Write-Host "Iniciando MastroBistro..." -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green
Write-Host ""

# Backend
Write-Host "1. Iniciando Backend (Uvicorn en puerto 8000)..." -ForegroundColor Yellow
Start-Process pwsh -ArgumentList "-NoExit", "-Command", "cd `$(pwd); uvicorn backend.main:app --reload --port 8000" -WindowStyle Normal

Start-Sleep -Seconds 2

# Frontend Build
Write-Host "2. Compilando Frontend..." -ForegroundColor Yellow
cd frontend\react-app
npm run build
cd ..\..

Start-Sleep -Seconds 2

# Frontend Preview Server
Write-Host "3. Iniciando Frontend Preview (puerto 4173)..." -ForegroundColor Yellow
Start-Process pwsh -ArgumentList "-NoExit", "-Command", "cd `$(pwd)\frontend\react-app; npm run preview" -WindowStyle Normal

Start-Sleep -Seconds 2

Write-Host ""
Write-Host "================================" -ForegroundColor Green
Write-Host "✅ Servidores iniciados!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green
Write-Host ""
Write-Host "Frontend:  http://localhost:4173" -ForegroundColor Cyan
Write-Host "Backend:   http://localhost:8000" -ForegroundColor Cyan
Write-Host "Backend Docs: http://localhost:8000/docs" -ForegroundColor Cyan
Write-Host ""
Write-Host "Notas:" -ForegroundColor Yellow
Write-Host "- Cuando hagas cambios en el código, ejecuta: npm run build" -ForegroundColor Yellow
Write-Host "- Luego recarga el navegador (Ctrl+R)" -ForegroundColor Yellow
Write-Host ""

