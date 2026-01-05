# Sehat Saathi - Modular Project Structure

This project has been refactored from a single-file monolithic structure into a modular, maintainable codebase.

## Project Structure

```
sih2025/
├── frontend/              # React frontend application
│   ├── public/           # Static assets
│   │   ├── index.html   # Main HTML entry point
│   │   └── styles.css   # Global styles
│   └── src/
│       ├── main.jsx      # React entry point
│       ├── App.jsx       # Main app component with routing
│       ├── components/   # React components
│       │   ├── AuthScreen.jsx
│       │   ├── LoginScreen.jsx
│       │   ├── SignUpScreen.jsx
│       │   ├── Dashboard.jsx
│       │   ├── HealthRecordsScreen.jsx
│       │   ├── VaccinationsScreen.jsx
│       │   ├── FindClinicScreen.jsx
│       │   ├── FindMedicineScreen.jsx
│       │   ├── SelectSpecializationScreen.jsx
│       │   ├── DoctorListScreen.jsx
│       │   ├── ProfileScreen.jsx
│       │   ├── AlertsScreen.jsx
│       │   ├── MyAppointmentsScreen.jsx
│       │   ├── AISymptomCheckerScreen.jsx
│       │   ├── JitsiMeetScreen.jsx
│       │   ├── ScreenTemplate.jsx
│       │   └── Icons.jsx
│       ├── utils/        # Utility modules
│       │   ├── constants.js    # Supabase config, AI data
│       │   ├── translations.js # Multi-language support
│       │   ├── styles.js      # Centralized styles
│       │   ├── scriptLoader.js # Dynamic script loading
│       │   ├── helpers.js     # Helper functions
│       │   └── aiData.js      # AI symptom checker data
│       └── doctor/       # Doctor portal (to be refactored)
│           └── App.jsx
├── backend/              # FastAPI backend
│   ├── main.py          # FastAPI application
│   ├── requirements.txt  # Python dependencies
│   └── README.md        # Backend setup instructions
├── doctor/              # Original doctor portal (legacy)
│   ├── index.html
│   └── server.js
├── main.jsx             # Original monolithic file (legacy)
├── index.html           # Original HTML (legacy)
└── package.json         # Frontend dependencies

```

## Features

### Frontend
- **Modular Components**: Each screen/feature is a separate React component
- **Centralized Utilities**: Styles, translations, constants, and helpers are in dedicated files
- **Multi-language Support**: English, Hindi, and Punjabi translations
- **AI Symptom Checker**: Intelligent symptom analysis with voice input
- **Real-time Queue Management**: Live updates for appointment queues
- **Video Consultations**: Jitsi Meet integration for telemedicine

### Backend (FastAPI)
- RESTful API endpoints for:
  - Patient authentication and registration
  - Doctor and specialization management
  - Appointment queue management
  - Chemist/pharmacy listings

## Setup Instructions

### Frontend
1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

### Backend
1. Install Python dependencies:
```bash
cd backend
pip install -r requirements.txt
```

2. Run FastAPI server:
```bash
python main.py
# or
uvicorn main:app --reload
```

## Key Improvements

1. **Separation of Concerns**: Each component has a single responsibility
2. **Reusability**: Common components like `ScreenTemplate` and `Icons` are shared
3. **Maintainability**: Easy to locate and modify specific features
4. **Scalability**: New features can be added as new components
5. **Type Safety**: Better code organization enables easier type checking
6. **Testing**: Modular structure makes unit testing feasible

## Migration Notes

- The original `main.jsx` file is preserved for reference
- All functionality has been extracted into modular components
- The doctor portal (`doctor/index.html`) is marked for future refactoring
- Backend API is ready for integration with frontend

## Next Steps

1. Complete doctor portal refactoring
2. Add TypeScript for type safety
3. Implement comprehensive error handling
4. Add unit tests for components
5. Set up CI/CD pipeline

