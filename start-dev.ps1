# ═══════════════════════════════════════════════════════════════════════════
#  AYUSH-Care MediKiosk — Development Startup Script (PowerShell)
# ═══════════════════════════════════════════════════════════════════════════

Write-Host "════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "   AYUSH-Care MediKiosk - Starting Development Servers   " -ForegroundColor Cyan
Write-Host "════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

# Check if Python is installed
if (-not (Get-Command python -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Python not found. Please install Python 3.11+ first." -ForegroundColor Red
    exit 1
}

# Check if Node.js is installed
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Node.js not found. Please install Node.js 18+ first." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Python version:" -ForegroundColor Green
python --version
Write-Host ""

Write-Host "✅ Node.js version:" -ForegroundColor Green
node --version
Write-Host ""

# ─── Backend Setup ─────────────────────────────────────────────────────────

Write-Host "📦 Setting up Backend (FastAPI)..." -ForegroundColor Yellow

if (-not (Test-Path "server\.venv")) {
    Write-Host "Creating Python virtual environment..." -ForegroundColor Cyan
    Set-Location server
    python -m venv .venv
    Set-Location ..
}

Write-Host "Installing Python dependencies..." -ForegroundColor Cyan
Set-Location server
& .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt --quiet
Set-Location ..

# ─── Frontend Setup ────────────────────────────────────────────────────────

Write-Host ""
Write-Host "📦 Setting up Frontend (React + Vite)..." -ForegroundColor Yellow

if (-not (Test-Path "client\node_modules")) {
    Write-Host "Installing Node.js dependencies..." -ForegroundColor Cyan
    Set-Location client
    npm install
    Set-Location ..
}

# ─── Environment Check ─────────────────────────────────────────────────────

Write-Host ""
if (-not (Test-Path "server\.env")) {
    Write-Host "⚠️  No .env file found. Copying from .env.example..." -ForegroundColor Yellow
    Copy-Item "server\.env.example" "server\.env"
    Write-Host "📝 Please edit server/.env with your API keys" -ForegroundColor Cyan
}

# ─── Start Servers ─────────────────────────────────────────────────────────

Write-Host ""
Write-Host "════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "   🚀 Starting Development Servers...                    " -ForegroundColor Cyan
Write-Host "════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

Write-Host "📡 Backend API will start at:  http://localhost:8000" -ForegroundColor Green
Write-Host "📡 API Docs available at:      http://localhost:8000/docs" -ForegroundColor Green
Write-Host "🌐 Frontend will start at:     http://localhost:5173" -ForegroundColor Green
Write-Host ""
Write-Host "   Patient Kiosk:    http://localhost:5173/#/kiosk" -ForegroundColor Cyan
Write-Host "   Physician Station: http://localhost:5173/#/doctor" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop all servers" -ForegroundColor Yellow
Write-Host ""

# Start backend in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\server'; .\.venv\Scripts\Activate.ps1; Write-Host '🔧 Backend Server Starting...' -ForegroundColor Green; uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"

# Wait 3 seconds for backend to initialize
Start-Sleep -Seconds 3

# Start frontend in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\client'; Write-Host '🎨 Frontend Server Starting...' -ForegroundColor Green; npm run dev"

Write-Host "✅ Servers started successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Check the new terminal windows for server logs." -ForegroundColor Cyan
Write-Host "To stop: Close the terminal windows or press Ctrl+C in them." -ForegroundColor Yellow
