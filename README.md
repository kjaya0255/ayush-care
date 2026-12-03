# AYUSH-Care MediKiosk

**Offline-capable, Bilingual Clinical Intake Kiosk for Indian Public Hospitals**

AYUSH-Care is an expedited patient intake system designed for high-throughput Outpatient Departments (OPDs) in Indian public hospitals and Ayurvedic apex institutions. The system offloads routine 4-minute history-taking, constitutional scoring, and document scanning from the doctor's desk to an interactive terminal in the waiting area.

---

## 🌟 Key Features

### **Patient Kiosk Terminal**
- ✅ **Bilingual UI**: Hindi & English with voice input across all screens
- ✅ **Zero-Literacy Access**: Opt-in air-gesture cursor via MediaPipe, touch & audio
- ✅ **SOCRATES Protocol**: 35 doctor-curated questions across 4 disease sets
- ✅ **Red Flag Detection**: <1ms regex emergency scan for life-threatening symptoms
- ✅ **Prakriti Assessment**: 15 Charaka Samhita markers with deterministic scoring
- ✅ **Document OCR**: Groq Llama 4 Scout + RapidOCR ONNX spatial verification
- ✅ **CDSS Safety**: 3,705 Indian/AYUSH formulary normalization, drug-allergy alerts
- ✅ **Privacy-First**: DPDP Act 2023 compliant, 60s auto-wipe, encrypted scans

### **Physician Review Station**
- ✅ **10-Second Case Sheet**: 4-quadrant clinical summary
- ✅ **Real-time Queue**: Auto-polling OPD queue with emergency elevation
- ✅ **FHIR R4 Export**: ABDM/NDHM-compliant HL7 bundles
- ✅ **Provenance Badges**: 6-color attribution (Patient/Document/System)
- ✅ **1-Click Presets**: BAMS prescription templates & HIS export

---

## 📁 Repository Structure

```
aws-hackethon/
├── client/                       # React 18 + TypeScript + Vite
│   ├── src/
│   │   ├── components/
│   │   │   ├── shared/           # KioskHeader, StateEmblem
│   │   │   └── ui/               # KioskButton, AudioSpeaker
│   │   ├── config/               # Question sets, Prakriti questions
│   │   ├── pages/
│   │   │   ├── patient/          # 10-step kiosk flow
│   │   │   └── physician/        # Doctor login, queue, case review
│   │   ├── stores/               # Zustand state management
│   │   └── types/                # TypeScript type definitions
│   ├── package.json
│   └── vite.config.ts
│
├── server/                       # FastAPI + Python 3.11+
│   ├── app/
│   │   ├── routers/              # API endpoints
│   │   ├── services/             # Business logic (prakriti, red flags, OCR)
│   │   ├── models/               # Pydantic schemas
│   │   └── main.py               # FastAPI entrypoint
│   ├── requirements.txt
│   └── .env.example
│
└── README.md
```

---

## 🚀 Getting Started

### **Prerequisites**
- **Node.js**: v18.0.0 or higher
- **Python**: v3.11 or higher
- **Git**: For cloning the repository

### **1. Clone the Repository**
```bash
git clone <repository-url>
cd "aws hackethon"
```

---

### **2. Backend Setup (FastAPI)**

```bash
cd server

# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your API keys (optional for demo)

# Run the server
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

**Server will start at:** `http://localhost:8000`  
**API Docs:** `http://localhost:8000/docs`

---

### **3. Frontend Setup (React + Vite)**

```bash
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend will start at:** `http://localhost:5173`

#### **Access the System:**
- **Patient Kiosk**: `http://localhost:5173/#/kiosk`
- **Physician Station**: `http://localhost:5173/#/doctor`

---

## 🎯 Usage Guide

### **Patient Kiosk Flow (10 Steps)**

1. **Idle Screen** → Touch to start
2. **Language Selection** → English / Hindi
3. **Department Selection** → AYUSH / General Medicine
4. **Registration** → Name, age, gender, allergies
5. **Consent** → DPDP Act 2023 audio consent
6. **Chief Complaint** → Voice/text input with red flag scan
7. **Questionnaire** → SOCRATES-based disease questions
8. **Vitals Capture** → BP, HR, temperature, SpO₂
9. **Prakriti Assessment** (AYUSH only) → 15 constitutional markers
10. **Document Scanner** → Upload prescriptions/lab reports
11. **Token Issuance** → Print queue token (60s auto-clear)

### **Physician Review Station**

1. **Login** → Enter Doctor ID + 4-digit PIN
2. **Queue Monitor** → Real-time patient list with triage levels
3. **Case Review** → 4-quadrant clinical summary
   - **Q1**: Chief Complaint & HPI timeline
   - **Q2**: Prakriti Tridosha radar chart (AYUSH)
   - **Q3**: Vitals, chronic history, known allergies
   - **Q4**: OCR-extracted medications & lab values
4. **Complete Consultation** → Mark as done & return to queue

---

## 🔐 Security & Compliance

- **DPDP Act 2023**: Data minimization, explicit consent, 60s auto-wipe
- **Encryption**: Fernet-encrypted scan vault (purged on review)
- **Aadhaar Privacy**: 4-digit fragments salted & SHA-256 hashed
- **ABDM/NDHM**: HL7 FHIR R4 Bundle serialization
- **WCAG AAA**: High-contrast, keyboard navigation, screen reader support

---

## 🛠️ Technology Stack

### **Frontend**
- React 18, TypeScript, Vite
- TailwindCSS (GIGW 3.0 compliant palette)
- Zustand (state management)
- Recharts (Prakriti radar chart)
- Framer Motion (animations)

### **Backend**
- FastAPI, Python 3.11+
- SQLite WAL (offline), Supabase (cloud sync)
- RapidOCR ONNX (pure Python, zero OS deps)
- Groq API (Llama 4 Scout, Whisper v3 Turbo)
- Google Gemini (fallback vision)

---

## 📊 Clinical Governance

### **Deterministic Core**
- **Question Sets**: 4 audited disease trees (35 questions)
- **Prakriti Scoring**: Charaka Samhita arithmetic (no LLM)
- **Red Flags**: <0.5ms regex scan (no network call)

### **LLM-Assisted (Optional)**
- **Complaint Inference**: Groq/Gemini for unmatched symptoms
- **OCR Extraction**: Llama 4 Scout Vision + RapidOCR cross-check

---

## 🧪 Testing

```bash
cd server

# Run test suite
pytest -v

# Run with coverage
pytest --cov=app --cov-report=html
```

**Test Coverage**:
- ✅ Prakriti scoring arithmetic
- ✅ Red flag detection
- ✅ OCR verification
- ✅ Question set syntax
- ✅ FHIR bundle generation
- ✅ E2E patient journeys

---

## 📦 Build for Production

### **Frontend**
```bash
cd client
npm run build
# Output: client/dist/
```

### **Backend**
```bash
cd server

# Install production dependencies only
pip install --no-dev -r requirements.txt

# Run with Gunicorn
gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker -b 0.0.0.0:8000
```

---

## 🌐 Deployment

### **Docker Compose (Recommended)**
```yaml
# docker-compose.yml
version: '3.8'
services:
  backend:
    build: ./server
    ports:
      - "8000:8000"
    volumes:
      - ./data:/app/data
    environment:
      - DATABASE_URL=sqlite+aiosqlite:///./data/ayush_care.db

  frontend:
    build: ./client
    ports:
      - "80:80"
    depends_on:
      - backend
```

```bash
docker-compose up -d
```

---

## 📝 Configuration

### **Environment Variables (.env)**

```env
# API Keys
GROQ_API_KEY=your_groq_key
GEMINI_API_KEY=your_gemini_key

# Database
SQLITE_DB_PATH=./data/ayush_care.db

# Security
SECRET_KEY=your-32-char-secret
FERNET_KEY=generate-with-cryptography-fernet
```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- **All India Institute of Ayurveda (AIIA)** for domain expertise
- **Charaka Samhita** (Vimana Sthana) for Prakriti framework
- **ABDM/NHA** for FHIR R4 standards
- **Groq** for ultra-fast LLM inference
- **RapidOCR** for pure-Python OCR

---

## 📞 Support

For questions or issues:
- 📧 Email: support@ayushcare.in
- 🐛 Issues: GitHub Issues
- 📖 Docs: `/docs` endpoint

---

**Built with ❤️ for Indian public healthcare**

---

## 🎨 Screenshots

### Patient Kiosk - Language Selection
![Language Selection](docs/screenshots/language.png)

### Patient Kiosk - Prakriti Radar Chart
![Prakriti Chart](docs/screenshots/prakriti.png)

### Physician - 4-Quadrant Case Review
![Case Review](docs/screenshots/case-review.png)

---

## 🔄 Roadmap

- [ ] 22-language support (all scheduled Indian languages)
- [ ] Offline-first PWA with background sync
- [ ] Thermal printer integration
- [ ] Raspberry Pi 4 deployment guide
- [ ] Voice-only mode for visually impaired
- [ ] Integration with HMS/HIS (HealthConnect, Bahmni)
- [ ] ABDM Health Locker push

---

**Version:** 1.0.0  
**Last Updated:** January 2026
