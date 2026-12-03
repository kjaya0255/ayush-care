# 🚀 AYUSH-Care MediKiosk — Quick Start Guide

Get the system running in **under 5 minutes**.

---

## ⚡ One-Command Start (Windows PowerShell)

```powershell
# From project root directory
.\start-dev.ps1
```

This script will:
1. ✅ Check Python & Node.js installation
2. ✅ Create virtual environment
3. ✅ Install all dependencies
4. ✅ Copy .env.example to .env
5. ✅ Start both backend & frontend servers

---

## 🎯 Access the System

After running the startup script, open your browser:

### **Patient Kiosk Terminal**
```
http://localhost:5173/#/kiosk
```

**Demo Flow:**
1. Touch screen to start
2. Select **English** or **हिंदी**
3. Choose **AYUSH** or **General Medicine**
4. Fill registration (use any dummy data)
5. Accept consent
6. Enter chief complaint (try: "Knee pain for 3 months")
7. Answer questions
8. Enter vitals (optional)
9. Complete Prakriti assessment (AYUSH only)
10. Get your token number!

---

### **Physician Review Station**
```
http://localhost:5173/#/doctor
```

**Demo Login:**
- **Doctor ID:** `DR001` (any ID works)
- **PIN:** `1234` (any 4-digit PIN works)

**What to Review:**
- See the OPD queue with demo patients
- Click "Review Case" to see 4-quadrant clinical summary
- Note the emergency case with **red flag** at Position #1

---

## 🔧 Manual Setup (If Script Fails)

### **Backend (Terminal 1)**
```bash
cd server
python -m venv .venv
.venv\Scripts\activate      # Windows
# source .venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

### **Frontend (Terminal 2)**
```bash
cd client
npm install
npm run dev
```

---

## 📡 API Documentation

Once the backend is running, visit:

```
http://localhost:8000/docs
```

Interactive Swagger UI with all API endpoints.

---

## 🧪 Test API Endpoints

### Health Check
```bash
curl http://localhost:8000/health
```

### Create Session
```bash
curl -X POST http://localhost:8000/api/sessions/create \
  -H "Content-Type: application/json" \
  -d '{"language": "en", "department": "ayush"}'
```

### Get Queue
```bash
curl http://localhost:8000/api/queue/
```

---

## 🎨 Key Features to Try

### 1. **Red Flag Detection**
In the Chief Complaint screen, type:
- "Crushing chest pain radiating to left arm"
- Watch the emergency alert trigger!

### 2. **Prakriti Radar Chart**
- Select **AYUSH Department**
- Complete the 15 constitutional questions
- See your Vata-Pitta-Kapha percentages

### 3. **Bilingual Interface**
- Select **हिंदी** language
- All screens automatically switch to Hindi

### 4. **Voice Input** (Browser must support Web Speech API)
- Click the microphone icon on any text input
- Speak your complaint/answer
- Works in both English & Hindi

---

## 🐛 Troubleshooting

### "Port 8000 already in use"
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:8000 | xargs kill -9
```

### "Port 5173 already in use"
```bash
# Edit client/vite.config.ts
server: {
  port: 5174  # Change to any available port
}
```

### "Module not found" errors
```bash
# Backend
cd server
pip install -r requirements.txt --force-reinstall

# Frontend
cd client
rm -rf node_modules package-lock.json
npm install
```

### Database errors
```bash
# Delete and recreate
rm -rf server/data
# Server will auto-create on next start
```

---

## 📦 Project Structure Overview

```
aws-hackethon/
├── client/          → React frontend (Patient + Physician)
│   ├── src/
│   │   ├── pages/patient/      → 10-step kiosk flow
│   │   ├── pages/physician/    → Doctor queue & case review
│   │   ├── components/         → Reusable UI components
│   │   ├── stores/             → Zustand state management
│   │   └── config/             → Question sets, Prakriti
│
├── server/          → FastAPI backend
│   ├── app/
│   │   ├── routers/            → API endpoints
│   │   ├── services/           → Business logic
│   │   └── models/             → Pydantic schemas
│
├── README.md        → Full documentation
├── QUICKSTART.md    → This file
└── start-dev.ps1    → One-command startup
```

---

## 🎯 Next Steps

1. ✅ **Explore the Code**
   - Check `client/src/config/questionSets.ts` for clinical questions
   - See `server/app/services/prakriti_scoring.py` for Charaka Samhita logic

2. ✅ **Configure API Keys** (Optional)
   - Edit `server/.env`
   - Add your Groq/Gemini keys for LLM features
   - Most features work without keys in demo mode

3. ✅ **Run Tests**
   ```bash
   cd server
   pytest -v
   ```

4. ✅ **Build for Production**
   ```bash
   # Frontend
   cd client
   npm run build

   # Backend
   cd server
   pip install gunicorn
   gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker
   ```

---

## 💡 Tips

- **Performance**: First load may take 2-3 seconds while Vite compiles
- **Offline Mode**: Works without internet (except LLM features)
- **Mobile**: Fully responsive, test on tablet/phone browsers
- **Screen Size**: Optimized for 1920×1080 kiosk displays
- **Language**: Switch anytime in patient flow

---

## 📞 Need Help?

- 📖 **Full Docs**: See [README.md](README.md)
- 🐛 **Issues**: GitHub Issues
- 🔧 **API Docs**: http://localhost:8000/docs
- 📧 **Support**: support@ayushcare.in

---

## ✅ Verification Checklist

After starting the system, verify:

- [ ] Backend health check responds: http://localhost:8000/health
- [ ] Frontend loads: http://localhost:5173
- [ ] Patient kiosk accessible: http://localhost:5173/#/kiosk
- [ ] Doctor login works: http://localhost:5173/#/doctor
- [ ] API docs visible: http://localhost:8000/docs
- [ ] No console errors in browser dev tools
- [ ] Language switching works
- [ ] Prakriti radar chart displays (AYUSH dept)
- [ ] Queue shows demo patients
- [ ] 4-quadrant case review loads

---

**You're all set! 🎉**

**Start with the Patient Kiosk and go through the full intake flow.**

---

*Last Updated: January 2026*
