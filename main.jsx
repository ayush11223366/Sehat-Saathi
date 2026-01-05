import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import ReactDOM from 'react-dom/client';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
// --- SUPABASE & GOOGLE MAPS SETUP ---
// You must replace this with your own key from the Google Cloud Console.


// Supabase Credentials
const supabaseUrl = 'https://ysophntcsswnzpqhbfow.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlzb3BobnRjc3N3bnpwcWhiZm93Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1Mzk1MzEsImV4cCI6MjA3MjExNTUzMX0.XdTpQwQuIpzRdhfqJ99Y962DPxLamgdMSaf031z5OjQ';
let supabase;


// --- TRANSLATIONS ---
const translations = {
  en: {
    appName: 'Sehat Saathi',
    loginTitle: 'Patient Login',
    signupTitle: 'Patient Registration',
    healthIdLabel: 'Enter your Unique Health ID',
    loginButton: 'Login',
    welcome: 'Welcome',
    dashboard: 'Dashboard',
    healthRecords: 'My Health Records',
    vaccinations: 'Vaccinations',
    findClinic: 'Find Clinic',
    findMedicine: 'Find My Medicine',
    bookAppointment: 'Book Appointment',
    myAppointments: 'My Appointments',
    myProfile: 'My Profile',
    alerts: 'Health Alerts',
    logout: 'Logout',
    selectLanguage: 'Select Language',
    personalInfo: 'Personal Information',
    name: 'Name',
    age: 'Age',
    uniqueId: 'Unique ID',
    aadharNumber: 'Aadhar Number',
    phoneNumber: 'Phone Number',
    currentAddress: 'Current Address',
    currentDistrict: 'Current District',
    loading: 'Loading...',
    appLoading: 'Loading Application...',
    appError: 'Error: Could not load required scripts.',
    healthIdQrCode: 'My Health ID QR Code',
    precautions: 'Precautions',
    availableDoctors: 'Available Doctors',
    bookNow: 'Join Queue', // Changed from 'Book Now'
    selectDate: 'Select a Date',
    selectTime: "Select Today's Time Slot",
    confirmBooking: 'Confirm Booking',
    noAccount: "Don't have an account?",
    signUp: "Sign Up",
    haveAccount: "Already have an account?",
    fullNameLabel: "Full Name",
    getOtpButton: "Get OTP",
    verifyAndRegister: "Verify & Register",
    otpLabel: "Enter OTP",
    otpSent: "OTP Sent (For demo, use 123456)",
    signupSuccess: "Registration successful! Your new Unique Health ID is:",
    aadharExistsError: "This Aadhar number is already registered.",
    selectSpecialization: "Select a Specialization",
    noDoctorsFound: "Sorry, no doctors are available in this specialization right now.",
    doctorNotAvailable: "Unavailable for consultation",
    bookVideoConsultancy: "Book a General Video Consultancy",
    medicalHistory: 'Medical History',
    prescriptions: 'Prescriptions',
    labReports: 'Lab Reports',
    viewReport: 'View/Download',
    status: 'Status',
    active: 'Active',
    cured: 'Cured',
    physicalHours: 'Physical Hours',
    offlineTimings: 'In-Clinic Timings',
    virtualTimings: 'Video Consultation Timings',
    bookingSuccess: 'Appointment booked successfully!', // Will be replaced by queue message
    bookingError: 'Could not book appointment. Please try again.',
    noSlots: 'No available slots for today.',
    gettingLocation: 'Getting your location...',
    findingClinics: 'Finding nearby clinics...',
    locationDenied: 'Location access was denied. Please enable location services to find nearby hospitals.',
    enableLocationPrompt: 'To find nearby hospitals, please allow this app to access your location.',
    enableLocationButton: 'Enable Location',
    mapDescription: 'The map shows your current location. Nearby hospitals are marked with blue pins.',
    upcoming: 'In Queue / Upcoming', // Changed from 'Upcoming'
    past: 'Past',
    joinMeeting: 'Join Meeting',
    waitingForDoctor: 'Waiting for doctor to start...',
    endCall: 'End Call',
    aiChecker: 'AI Symptom Check',
    aiWelcomeTitle: "How can I help you?",
    aiWelcomeSubtitle: "Please choose an option below to get started.",
    aiSymptomsBtn: "Check by Symptoms or Body Part",
    aiDoctorBtn: "Choose a Doctor Specialist",
    aiChatWelcome: 'Hello! I am a health assistant. Please describe your main symptom or affected body part to begin.',
    aiInitialPrompt: 'Describe your symptom OR the affected body part (e.g., fever, cough, stomach).',
    aiInputPlaceholder: 'Type or use voice...',
    aiDisclaimer: 'This is not a medical diagnosis. Always consult a doctor for health concerns.',
    aiSymptomNotFound: "I'm sorry, I could not identify a clear symptom. Please try rephrasing or select a specialist directly.",
    aiThinking: "Analyzing your symptom...",
    aiRecommendation: "Based on your description, I recommend consulting with a {{doctor}}.",
    aiDirectSelectionTitle: "Choose a specialist:",
    aiBodyPartRecommendation: "For issues related to the {{bodyPart}}, it's best to consult a {{doctor}}.",
    aiConnectWith: "Find a {{doctor}}",
    aiStartOver: "Start Over",
    yes: "Yes", no: "No", dry: "Dry", with_phlegm: "With Phlegm", mild: "Mild", severe: "Severe", clear: "Clear", "yellow/green": "Yellow/Green",
    from_injury: "From an injury", on_its_own: "On its own",
  },
  pa: {
    appName: 'ਸਿਹਤ ਸਾਥੀ',
    loginTitle: 'ਮਰੀਜ਼ ਲਾਗਇਨ',
    signupTitle: 'ਮਰੀਜ਼ ਰਜਿਸਟਰੇਸ਼ਨ',
    healthIdLabel: 'ਆਪਣੀ ਵਿਲੱਖਣ ਸਿਹਤ ਆਈਡੀ ਦਰਜ ਕਰੋ',
    loginButton: 'ਲਾਗਇਨ ਕਰੋ',
    welcome: 'ਜੀ ਆਇਆਂ ਨੂੰ',
    dashboard: 'ਡੈਸ਼ਬੋਰਡ',
    healthRecords: 'ਮੇਰੇ ਸਿਹਤ ਰਿਕਾਰਡ',
    vaccinations: 'ਟੀਕੇ',
    findClinic: 'ਕਲੀਨਿਕ ਲੱਭੋ',
    findMedicine: 'ਮੇਰੀ ਦਵਾਈ ਲੱਭੋ',
    bookAppointment: 'ਅਪਾਇੰਟਮੈਂਟ ਬੁੱਕ ਕਰੋ',
    myAppointments: 'ਮੇਰੀਆਂ ਅਪਾਇੰਟਮੈਂਟਾਂ',
    myProfile: 'ਮੇਰੀ ਪ੍ਰੋਫਾਈਲ',
    alerts: 'ਸਿਹਤ ਚਿਤਾਵਨੀਆਂ',
    logout: 'ਲੌਗ ਆਉਟ',
    selectLanguage: 'ਭਾਸ਼ਾ ਚੁਣੋ',
    personalInfo: 'ਨਿੱਜੀ ਜਾਣਕਾਰੀ',
    name: 'ਨਾਮ',
    age: 'ਉਮਰ',
    uniqueId: 'ਵਿਲੱਖਣ ਆਈਡੀ',
    aadharNumber: 'ਆਧਾਰ ਨੰਬਰ',
    phoneNumber: 'ਫੋਨ ਨੰਬਰ',
    currentAddress: 'ਮੌਜੂਦਾ ਪਤਾ',
    currentDistrict: 'ਮੌਜੂਦਾ ਜ਼ਿਲ੍ਹਾ',
    loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...',
    appLoading: 'ਐਪਲੀਕੇਸ਼ਨ ਲੋਡ ਹੋ ਰਹੀ ਹੈ...',
    appError: 'ਗਲਤੀ: ਲੋੜੀਂਦੀਆਂ ਸਕ੍ਰਿਪਟਾਂ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀਆਂ।',
    healthIdQrCode: 'ਮੇਰਾ ਸਿਹਤ ਆਈਡੀ QR ਕੋਡ',
    precautions: 'ਸਾਵਧਾਨੀਆਂ',
    availableDoctors: 'ਉਪਲਬਧ ਡਾਕਟਰ',
    bookNow: 'ਕਤਾਰ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ', // Changed
    selectDate: 'ਇੱਕ ਤਾਰੀਖ ਚੁਣੋ',
    selectTime: "ਅੱਜ ਦਾ ਸਮਾਂ ਸਲਾਟ ਚੁਣੋ",
    confirmBooking: 'ਬੁਕਿੰਗ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ',
    noAccount: "ਖਾਤਾ ਨਹੀਂ ਹੈ?",
    signUp: "ਸਾਈਨ ਅਪ ਕਰੋ",
    haveAccount: "ਪਹਿਲਾਂ ਤੋਂ ਹੀ ਖਾਤਾ ਹੈ?",
    fullNameLabel: "ਪੂਰਾ ਨਾਂਮ",
    getOtpButton: "OTP ਪ੍ਰਾਪਤ ਕਰੋ",
    verifyAndRegister: "ਤਸਦੀਕ ਕਰੋ ਅਤੇ ਰਜਿਸਟਰ ਕਰੋ",
    otpLabel: "OTP ਦਾਖਲ ਕਰੋ",
    otpSent: "OTP ਭੇਜਿਆ ਗਿਆ (ਡੈਮੋ ਲਈ, 123456 ਵਰਤੋਂ)",
    signupSuccess: "ਰਜਿਸਟਰੇਸ਼ਨ ਸਫਲ ਹੋਈ! ਤੁਹਾਡੀ ਨਵੀਂ ਵਿਲੱਖਣ ਸਿਹਤ ਆਈਡੀ ਹੈ:",
    aadharExistsError: "ਇਹ ਆਧਾਰ ਨੰਬਰ ਪਹਿਲਾਂ ਹੀ ਰਜਿਸਟਰਡ ਹੈ।",
    selectSpecialization: "ਇੱਕ ਮਾਹਰਤਾ ਚੁਣੋ",
    noDoctorsFound: "ਮਾਫ ਕਰਨਾ, ਇਸ ਮਾਹਰਤਾ ਵਿੱਚ ਇਸ ਸਮੇਂ ਕੋਈ ਡਾਕਟਰ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।",
    doctorNotAvailable: "ਸਲਾਹ-ਮਸ਼ਵਰੇ ਲਈ ਉਪਲਬਧ ਨਹੀਂ",
    bookVideoConsultancy: "ਇੱਕ ਆਮ ਵੀਡੀਓ ਸਲਾਹ-ਮਸ਼ਵਰਾ ਬੁੱਕ ਕਰੋ",
    medicalHistory: 'ਮੈਡੀਕਲ ਇਤਿਹਾਸ',
    prescriptions: 'ਨੁਸਖ਼ੇ',
    labReports: 'ਲੈਬ ਰਿਪੋਰਟਾਂ',
    viewReport: 'ਵੇਖੋ/ਡਾਊਨਲੋਡ ਕਰੋ',
    status: 'ਸਥਿਤੀ',
    active: 'ਸਰਗਰਮ',
    cured: 'ਠੀਕ ਹੋ ਗਿਆ',
    physicalHours: 'ਸਰੀਰਕ ਘੰਟੇ',
    offlineTimings: 'ਕਲੀਨਿਕ ਦੇ ਘੰਟੇ',
    virtualTimings: 'ਵੀਡੀਓ ਸਲਾਹ-ਮਸ਼ਵਰੇ ਦੇ ਘੰਟੇ',
    bookingSuccess: 'ਅਪਾਇੰਟਮੈਂਟ ਸਫਲਤਾਪੂਰਵਕ ਬੁੱਕ ਹੋ ਗਈ ਹੈ!',
    bookingError: 'ਅਪਾਇੰਟਮੈਂਟ ਬੁੱਕ ਨਹੀਂ ਹੋ ਸਕੀ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    noSlots: 'ਅੱਜ ਲਈ ਕੋਈ ਸਲਾਟ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।',
    gettingLocation: 'ਤੁਹਾਡਾ ਸਥਾਨ ਪ੍ਰਾਪਤ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
    findingClinics: 'ਨੇੜਲੇ ਕਲੀਨਿਕਾਂ ਦੀ ਖੋਜ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ...',
    locationDenied: 'ਸਥਾਨ ਪਹੁੰਚ ਤੋਂ ਇਨਕਾਰ ਕਰ ਦਿੱਤਾ ਗਿਆ। ਨੇੜਲੇ ਹਸਪਤਾਲਾਂ ਨੂੰ ਲੱਭਣ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਸਥਾਨ ਸੇਵਾਵਾਂ ਨੂੰ ਸਮਰੱਥ ਬਣਾਓ।',
    enableLocationPrompt: 'ਨੇੜਲੇ ਹਸਪਤਾਲਾਂ ਨੂੰ ਲੱਭਣ ਲਈ, ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਐਪ ਨੂੰ ਆਪਣੇ ਸਥਾਨ ਤੱਕ ਪਹੁੰਚਣ ਦੀ ਆਗਿਆ ਦਿਓ।',
    enableLocationButton: 'ਸਥਾਨ ਸਮਰੱਥ ਕਰੋ',
    mapDescription: 'ਨਕਸ਼ਾ ਤੁਹਾਡਾ ਮੌਜੂਦਾ ਸਥਾਨ ਦਿਖਾਉਂਦਾ ਹੈ। ਨੇੜਲੇ ਹਸਪਤਾਲਾਂ ਨੂੰ ਨੀਲੇ ਪਿੰਨਾਂ ਨਾਲ ਚਿੰਨ੍ਹਿਤ ਕੀਤਾ ਗਿਆ ਹੈ।',
    upcoming: 'ਕਤਾਰ ਵਿੱਚ / ਆਗਾਮੀ', // Changed
    past: 'ਪਿਛਲਾ',
    joinMeeting: 'ਮੀਟਿੰਗ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ',
    waitingForDoctor: 'ਡਾਕਟਰ ਦੇ ਸ਼ੁਰੂ ਹੋਣ ਦੀ ਉਡੀਕ ਹੈ...',
    endCall: 'ਕਾਲ ਖਤਮ ਕਰੋ',
    aiChecker: 'ਏਆਈ ਲੱਛਣ ਜਾਂਚ',
    aiWelcomeTitle: "ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
    aiWelcomeSubtitle: "ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਹੇਠਾਂ ਇੱਕ ਵਿਕਲਪ ਚੁਣੋ।",
    aiSymptomsBtn: "ਲੱਛਣਾਂ ਜਾਂ ਸਰੀਰ ਦੇ ਅੰਗ ਦੁਆਰਾ ਜਾਂਚ ਕਰੋ",
    aiDoctorBtn: "ਇੱਕ ਡਾਕਟਰ ਮਾਹਰ ਚੁਣੋ",
    aiChatWelcome: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਇੱਕ ਸਿਹਤ ਸਹਾਇਕ ਹਾਂ। ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੇ ਮੁੱਖ ਲੱਛਣ ਜਾਂ ਪ੍ਰਭਾਵਿਤ ਸਰੀਰ ਦੇ ਹਿੱਸੇ ਦਾ ਵਰਣਨ ਕਰੋ।',
    aiInitialPrompt: 'ਆਪਣੇ ਲੱਛਣ ਜਾਂ ਪ੍ਰਭਾਵਿਤ ਸਰੀਰ ਦੇ ਅੰਗ ਦਾ ਵਰਣਨ ਕਰੋ (ਜਿਵੇਂ, ਬੁਖਾਰ, ਖੰਘ, ਪੇਟ)।',
    aiInputPlaceholder: 'ਟਾਈਪ ਕਰੋ ਜਾਂ ਆਵਾਜ਼ ਦੀ ਵਰਤੋਂ ਕਰੋ...',
    aiDisclaimer: 'ਇਹ ਡਾਕਟਰੀ ਨਿਦਾਨ ਨਹੀਂ ਹੈ। ਸਿਹਤ ਸੰਬੰਧੀ ਚਿੰਤਾਵਾਂ ਲਈ ਹਮੇਸ਼ਾ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।',
    aiSymptomNotFound: "ਮੈਨੂੰ ਮਾਫ਼ ਕਰਨਾ, ਮੈਂ ਕਿਸੇ ਸਪੱਸ਼ਟ ਲੱਛਣ ਦੀ ਪਛਾਣ ਨਹੀਂ ਕਰ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਲਿਖਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ ਜਾਂ ਸਿੱਧੇ ਕਿਸੇ ਮਾਹਰ ਦੀ ਚੋਣ ਕਰੋ।",
    aiThinking: "ਤੁਹਾਡੇ ਲੱਛਣ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰ ਰਿਹਾ ਹਾਂ...",
    aiRecommendation: "ਤੁਹਾਡੇ ਵੇਰਵੇ ਦੇ ਆਧਾਰ 'ਤੇ, ਮੈਂ ਇੱਕ {{doctor}} ਨਾਲ ਸਲਾਹ ਕਰਨ ਦੀ ਸਿਫਾਰਸ਼ ਕਰਦਾ ਹਾਂ।",
    aiDirectSelectionTitle: "ਇੱਕ ਮਾਹਰ ਚੁਣੋ:",
    aiBodyPartRecommendation: "{{bodyPart}} ਨਾਲ ਸਬੰਧਤ ਮੁੱਦਿਆਂ ਲਈ, {{doctor}} ਨਾਲ ਸਲਾਹ ਕਰਨਾ ਸਭ ਤੋਂ ਵਧੀਆ ਹੈ।",
    aiConnectWith: "ਇੱਕ {{doctor}} ਲੱਭੋ",
    aiStartOver: "ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰੋ",
    yes: "ਹਾਂ", no: "ਨਹੀਂ", dry: "ਸੁੱਕੀ", with_phlegm: "ਬਲਗਮ ਨਾਲ", mild: "ਹਲਕਾ", severe: "ਗੰਭੀਰ", clear: "ਸਾਫ਼", "yellow/green": "ਪੀਲਾ/ਹਰਾ",
    from_injury: "ਸੱਟ ਤੋਂ", on_its_own: "ਆਪਣੇ ਆਪ",
  },
  hi: {
    appName: 'सेहत साथी',
    loginTitle: 'रोगी लॉगिन',
    signupTitle: 'रोगी पंजीकरण',
    healthIdLabel: 'अपनी यूनिक हेल्थ आईडी दर्ज करें',
    loginButton: 'लॉग इन करें',
    welcome: 'स्वागत है',
    dashboard: 'डैशबोर्ड',
    healthRecords: 'मेरे स्वास्थ्य रिकॉर्ड',
    vaccinations: 'टीकाकरण',
    findClinic: 'क्लिनिक खोजें',
    findMedicine: 'मेरी दवा खोजें',
    bookAppointment: 'अपॉइंटमेंट बुक करें',
    myAppointments: 'मेरे अपॉइंटमेंट्स',
    myProfile: 'मेरी प्रोफाइल',
    alerts: 'स्वास्थ्य चेतावनी',
    logout: 'लॉग आउट',
    selectLanguage: 'भाषा चुनें',
    personalInfo: 'व्यक्तिगत जानकारी',
    name: 'नाम',
    age: 'आयु',
    uniqueId: 'यूनिक आईडी',
    aadharNumber: 'आधार संख्या',
    phoneNumber: 'फ़ोन नंबर',
    currentAddress: 'वर्तमान पता',
    currentDistrict: 'वर्तमान जिला',
    loading: 'लोड हो रहा है...',
    appLoading: 'एप्लिकेशन लोड हो रहा है...',
    appError: 'त्रुटि: आवश्यक लिपियों को लोड नहीं किया जा सका।',
    healthIdQrCode: 'मेरा हेल्थ आईडी क्यूआर कोड',
    precautions: 'सावधानियां',
    availableDoctors: 'उपलब्ध डॉक्टर',
    bookNow: 'कतार में शामिल हों', // Changed
    selectDate: 'एक तारीख चुनें',
    selectTime: "आज का टाइम स्लॉट चुनें",
    confirmBooking: 'बुकिंग की पुष्टि करें',
    noAccount: "खाता नहीं है?",
    signUp: "साइन अप करें",
    haveAccount: "पहले से ही खाता है?",
    fullNameLabel: "पूरा नाम",
    getOtpButton: "OTP प्राप्त करें",
    verifyAndRegister: "सत्यापित करें और पंजीकरण करें",
    otpLabel: "OTP दर्ज करें",
    otpSent: "OTP भेजा गया (डेमो के लिए, 123456 का उपयोग करें)",
    signupSuccess: "पंजीकरण सफल! आपकी नई यूनिक हेल्थ आईडी है:",
    aadharExistsError: "यह आधार नंबर पहले से ही पंजीकृत है।",
    selectSpecialization: "एक विशेषज्ञता चुनें",
    noDoctorsFound: "क्षमा करें, इस विशेषज्ञता में अभी कोई डॉक्टर उपलब्ध नहीं है।",
    doctorNotAvailable: "परामर्श के लिए उपलब्ध नहीं है",
    bookVideoConsultancy: "एक सामान्य वीडियो परामर्श बुक करें",
    medicalHistory: 'चिकित्सा इतिहास',
    prescriptions: 'नुस्खे',
    labReports: 'लैब रिपोर्ट',
    viewReport: 'देखें/डाउनलोड करें',
    status: 'स्थिति',
    active: 'सक्रिय',
    cured: 'ठीक हो गया',
    physicalHours: 'शारीरिक घंटे',
    offlineTimings: 'क्लिनिक के घंटे',
    virtualTimings: 'वीडियो परामर्श के घंटे',
    bookingSuccess: 'अपॉइंटमेंट सफलतापूर्वक बुक हो गया है!',
    bookingError: 'अपॉइंटमेंट बुक नहीं हो सका। कृपया पुन प्रयास करें।',
    noSlots: 'आज के लिए कोई स्लॉट उपलब्ध नहीं है।',
    gettingLocation: 'आपका स्थान प्राप्त हो रहा है...',
    findingClinics: 'आस-पास के क्लीनिक खोज रहे हैं...',
    locationDenied: 'स्थान पहुंच अस्वीकृत। आस-पास के अस्पताल खोजने के लिए कृपया अपनी ब्राउज़र या साइट सेटिंग्स में स्थान सेवाएं सक्षम करें।',
    enableLocationPrompt: 'आस-पास के अस्पताल खोजने के लिए, कृपया इस ऐप को अपने स्थान तक पहुंचने की अनुमति दें।',
    enableLocationButton: 'स्थान सक्षम करें',
    mapDescription: 'नक्शा आपका वर्तमान स्थान दिखाता है। आस-पास के अस्पतालों को नीले पिन से चिह्नित किया गया है।',
    upcoming: 'कतार में / आगामी', // Changed
    past: 'पिछला',
    joinMeeting: 'मीटिंग में शामिल हों',
    waitingForDoctor: 'डॉक्टर के शुरू होने का इंतजार है...',
    endCall: 'कॉल समाप्त करें',
    aiChecker: 'एआई लक्षण परीक्षक',
    aiWelcomeTitle: "मैं आपकी कैसे मदद कर सकता हूँ?",
    aiWelcomeSubtitle: "शुरू करने के लिए कृपया नीचे एक विकल्प चुनें।",
    aiSymptomsBtn: "लक्षणों या शरीर के अंग द्वारा जांचें",
    aiDoctorBtn: "एक डॉक्टर विशेषज्ञ चुनें",
    aiChatWelcome: 'नमस्ते! मैं एक स्वास्थ्य सहायक हूँ। शुरू करने के लिए कृपया अपने मुख्य लक्षण या प्रभावित शरीर के अंग का वर्णन करें।',
    aiInitialPrompt: 'अपना लक्षण या प्रभावित शरीर का अंग बताएं (जैसे, बुखार, खांसी, पेट)।',
    aiInputPlaceholder: 'टाइप करें या आवाज का प्रयोग करें...',
    aiDisclaimer: 'यह एक चिकित्सा निदान नहीं है। स्वास्थ्य संबंधी चिंताओं के लिए हमेशा डॉक्टर से सलाह लें।',
    aiSymptomNotFound: "मुझे खेद है, मैं एक स्पष्ट लक्षण की पहचान नहीं कर सका। कृपया फिर से लिखने का प्रयास करें या सीधे एक विशेषज्ञ का चयन करें।",
    aiThinking: "आपके लक्षण का विश्लेषण कर रहा हूँ...",
    aiRecommendation: "आपके विवरण के आधार पर, मैं एक {{doctor}} से परामर्श करने की सलाह देता हूँ।",
    aiDirectSelectionTitle: "एक विशेषज्ञ चुनें:",
    aiBodyPartRecommendation: "{{bodyPart}} से संबंधित समस्याओं के लिए, {{doctor}} से परामर्श करना सबसे अच्छा है।",
    aiConnectWith: "एक {{doctor}} खोजें",
    aiStartOver: "फिर से शुरू करें",
    yes: "हाँ", no: "नहीं", dry: "सूखी", with_phlegm: "बलगम वाली", mild: "हल्का", severe: "गंभीर", clear: "साफ", "yellow/green": "पीला/हरा",
    from_injury: "चोट से", on_its_own: "अपने आप",
  },
};

// --- AI CHECKER DATA ---

const doctorList = {
  en: { "General Physician": "General Physician", "Pulmonologist": "Pulmonologist", "Neurologist": "Neurologist", "Gastroenterologist": "Gastroenterologist", "Dermatologist": "Dermatologist", "Orthopedic Specialist": "Orthopedic Specialist", "Cardiologist": "Cardiologist", "ENT Specialist": "ENT Specialist", "Ophthalmologist": "Ophthalmologist", "Gynecologist": "Gynecologist" },
  hi: { "General Physician": "सामान्य चिकित्सक", "Pulmonologist": "पल्मोनोलॉजिस्ट", "Neurologist": "न्यूरोलॉजिस्ट", "Gastroenterologist": "गैस्ट्रोएंटेरोलॉजिस्ट", "Dermatologist": "त्वचा विशेषज्ञ", "Orthopedic Specialist": "हड्डी रोग विशेषज्ञ", "Cardiologist": "हृदय रोग विशेषज्ञ", "ENT Specialist": "ईएनटी विशेषज्ञ", "Ophthalmologist": "नेत्र रोग विशेषज्ञ", "Gynecologist": "स्त्री रोग विशेषज्ञ" },
  pa: { "General Physician": "ਜਨਰਲ ਫਿਜ਼ੀਸ਼ੀਅਨ", "Pulmonologist": "ਪਲਮੋਨੋਲੋਜਿਸਟ", "Neurologist": "ਨਿਊਰੋਲੋਜਿਸਟ", "Gastroenterologist": "ਗੈਸਟ੍ਰੋਐਂਟਰੋਲੋਜਿਸਟ", "Dermatologist": "ਚਮੜੀ ਦੇ ਮਾਹਰ", "Orthopedic Specialist": "ਹੱਡੀਆਂ ਦਾ ਮਾਹਰ", "Cardiologist": "ਦਿਲ ਦੇ ਰੋਗਾਂ ਦੇ ਮਾਹਿਰ", "ENT Specialist": "ਈਐਨਟੀ ਮਾਹਰ", "Ophthalmologist": "ਅੱਖਾਂ ਦੇ ਮਾਹਿਰ", "Gynecologist": "ਇਸਤਰੀ ਰੋਗ ਮਾਹਰ" }
};

const bodyPartsMap = {
  en: { "stomach": "Gastroenterologist", "abdomen": "Gastroenterologist", "belly": "Gastroenterologist", "head": "Neurologist", "brain": "Neurologist", "chest": "Pulmonologist", "lungs": "Pulmonologist", "skin": "Dermatologist", "rash": "Dermatologist", "leg": "Orthopedic Specialist", "knee": "Orthopedic Specialist", "joint": "Orthopedic Specialist", "heart": "Cardiologist", "ear": "ENT Specialist", "nose": "ENT Specialist", "throat": "ENT Specialist", "eye": "Ophthalmologist", "vision": "Ophthalmologist" },
  hi: { "पेट": "Gastroenterologist", "सिर": "Neurologist", "मस्तिष्क": "Neurologist", "छाती": "Pulmonologist", "फेफड़े": "Pulmonologist", "त्वचा": "Dermatologist", "चकत्ते": "Dermatologist", "पैर": "Orthopedic Specialist", "घुटना": "Orthopedic Specialist", "जोड़": "Orthopedic Specialist", "दिल": "Cardiologist", "हृदय": "Cardiologist", "कान": "ENT Specialist", "नाक": "ENT Specialist", "गला": "ENT Specialist", "आंख": "Ophthalmologist", "दृष्टि": "Ophthalmologist" },
  pa: { "ਪੇਟ": "Gastroenterologist", "ਸਿਰ": "Neurologist", "ਦਿਮਾਗ": "Neurologist", "ਛਾਤੀ": "Pulmonologist", "ਫੇਫੜੇ": "Pulmonologist", "ਚਮੜੀ": "Dermatologist", "ਧੱਫੜ": "Dermatologist", "ਲੱਤ": "Orthopedic Specialist", "ਗੋਡਾ": "Orthopedic Specialist", "ਜੋੜ": "Orthopedic Specialist", "ਦਿਲ": "Cardiologist", "ਕੰਨ": "ENT Specialist", "ਨੱਕ": "ENT Specialist", "ਗਲਾ": "ENT Specialist", "ਅੱਖ": "Ophthalmologist", "ਨਜ਼ਰ": "Ophthalmologist" }
};

const symptomTree = {
  en: { "fever": { question: "Do you also have a sore throat or cough?", options: { "yes": { question: "Are you experiencing body aches?", options: { "yes": { recommendation: "You may have the flu. It's important to rest, stay hydrated, and monitor your temperature.", doctor: "General Physician" }, "no": { recommendation: "This could be a common cold. Rest and drink plenty of warm fluids.", doctor: "General Physician" } } }, "no": { question: "Do you have a rash or severe headache?", options: { "yes": { recommendation: "A fever with a rash or severe headache requires immediate medical attention.", doctor: "Neurologist" }, "no": { recommendation: "An isolated fever can have many causes. Please monitor your symptoms.", doctor: "General Physician" } } } } }, "cough": { question: "Is it a dry cough, or is it with phlegm?", options: { "dry": { question: "Do you also have a fever?", options: { "yes": { recommendation: "A dry cough with fever could be related to a viral infection like the flu. Rest and hydration are key.", doctor: "General Physician" }, "no": { recommendation: "A dry cough can be caused by allergies or irritants. Try steam inhalation and stay hydrated.", doctor: "Pulmonologist" } } }, "with_phlegm": { question: "Is the phlegm clear, or is it yellow/green?", options: { "clear": { recommendation: "A cough with clear phlegm is often viral. Rest and stay hydrated.", doctor: "General Physician" }, "yellow/green": { recommendation: "Yellow or green phlegm may suggest a bacterial infection.", doctor: "Pulmonologist" } } } } }, "headache": { question: "Is the headache mild or severe?", options: { "mild": { question: "Are you feeling stressed or have you had less sleep?", options: { "yes": { recommendation: "Mild headaches are often caused by stress or lack of sleep. Try to rest in a quiet, dark room.", doctor: "General Physician" }, "no": { recommendation: "Ensure you are well-hydrated. Sometimes dehydration can cause headaches.", doctor: "General Physician" } } }, "severe": { question: "Is the severe headache accompanied by dizziness, nausea, or sensitivity to light?", options: { "yes": { recommendation: "Severe headaches with these symptoms (like a migraine) need medical evaluation.", doctor: "Neurologist" }, "no": { recommendation: "Any severe, persistent headache is a reason to see a doctor to rule out serious conditions.", doctor: "Neurologist" } } } } }, "leg pain": { question: "Did the pain start from an injury, or on its own?", options: { "from_injury": { recommendation: "Pain from an injury should be checked by a specialist.", doctor: "Orthopedic Specialist" }, "on_its_own": { recommendation: "Pain that starts without an injury could be due to many reasons, like overuse or an underlying condition.", doctor: "General Physician" } } } },
  hi: { "बुखार": { question: "क्या आपको गले में खराश या खांसी भी है?", options: { "yes": { question: "क्या आपको शरीर में दर्द हो रहा है?", options: { "yes": { recommendation: "आपको फ्लू हो सकता है। आराम करना, हाइड्रेटेड रहना और अपने तापमान की निगरानी करना महत्वपूर्ण है।", doctor: "General Physician" }, "no": { recommendation: "यह एक सामान्य सर्दी हो सकती है। आराम करें और खूब गर्म तरल पदार्थ पिएं।", doctor: "General Physician" } } }, "no": { question: "क्या आपको कोई दाने या गंभीर सिरदर्द है?", options: { "yes": { recommendation: "दाने या गंभीर सिरदर्द के साथ बुखार के लिए तत्काल चिकित्सा ध्यान देने की आवश्यकता है।", doctor: "Neurologist" }, "no": { recommendation: "अकेले बुखार के कई कारण हो सकते हैं। कृपया अपने लक्षणों पर नजर रखें।", doctor: "General Physician" } } } } }, "खांसी": { question: "क्या यह सूखी खांसी है, या बलगम वाली है?", options: { "dry": { question: "क्या आपको बुखार भी है?", options: { "yes": { recommendation: "बुखार के साथ सूखी खांसी फ्लू जैसे वायरल संक्रमण से संबंधित हो सकती है। आराम और हाइड्रेशन महत्वपूर्ण हैं।", doctor: "General Physician" }, "no": { recommendation: "सूखी खांसी एलर्जी या जलन के कारण हो सकती है। भाप लेने की कोशिश करें और हाइड्रेटेड रहें।", doctor: "Pulmonologist" } } }, "with_phlegm": { question: "क्या बलगम साफ है, या पीला/हरा है?", options: { "clear": { recommendation: "साफ बलगम वाली खांसी अक्सर वायरल होती है। आराम करें और हाइड्रेटेड रहें।", doctor: "General Physician" }, "yellow/green": { recommendation: "पीला या हरा बलगम एक जीवाणु संक्रमण का सुझाव दे सकता है।", doctor: "Pulmonologist" } } } } }, "सिरदर्द": { question: "क्या सिरदर्द हल्का है या गंभीर?", options: { "mild": { question: "क्या आप तनावग्रस्त महसूस कर रहे हैं या आपकी नींद कम हुई है?", options: { "yes": { recommendation: "हल्का सिरदर्द अक्सर तनाव या नींद की कमी के कारण होता है। एक शांत, अंधेरे कमरे में आराम करने की कोशिश करें।", doctor: "General Physician" }, "no": { recommendation: "सुनिश्चित करें कि आप अच्छी तरह से हाइड्रेटेड हैं। कभी-कभी निर्जलीकरण से सिरदर्द हो सकता है।", doctor: "General Physician" } } }, "severe": { question: "क्या गंभीर सिरदर्द के साथ चक्कर आना, मतली, या प्रकाश के प्रति संवेदनशीलता है?", options: { "yes": { recommendation: "इन लक्षणों (जैसे माइग्रेन) के साथ गंभीर सिरदर्द के लिए चिकित्सा मूल्यांकन की आवश्यकता होती है।", doctor: "Neurologist" }, "no": { recommendation: "कोई भी गंभीर, लगातार सिरदर्द गंभीर स्थितियों से इंकार करने के लिए डॉक्टर को देखने का एक कारण है।", doctor: "Neurologist" } } } } }, "पैर दर्द": { question: "क्या दर्द चोट से शुरू हुआ, या अपने आप?", options: { "from_injury": { recommendation: "चोट से होने वाले दर्द की जांच किसी विशेषज्ञ से करानी चाहिए।", doctor: "Orthopedic Specialist" }, "on_its_own": { recommendation: "बिना चोट के शुरू होने वाला दर्द कई कारणों से हो सकता है, जैसे अधिक उपयोग या कोई अंतर्निहित स्थिति।", doctor: "General Physician" } } } },
  pa: { "ਬੁਖਾਰ": { question: "ਕੀ ਤੁਹਾਨੂੰ ਗਲੇ ਵਿੱਚ ਖਰਾਸ਼ ਜਾਂ ਖੰਘ ਵੀ ਹੈ?", options: { "yes": { question: "ਕੀ ਤੁਸੀਂ ਸਰੀਰ ਵਿੱਚ ਦਰਦ ਮਹਿਸੂਸ ਕਰ ਰਹੇ ਹੋ?", options: { "yes": { recommendation: "ਤੁਹਾਨੂੰ ਫਲੂ ਹੋ ਸਕਦਾ ਹੈ। ਆਰਾਮ ਕਰਨਾ, ਹਾਈਡਰੇਟਿਡ ਰਹਿਣਾ, ਅਤੇ ਆਪਣੇ ਤਾਪਮਾਨ ਦੀ ਨਿਗਰਾਨੀ ਕਰਨਾ ਮਹੱਤਵਪੂਰਨ ਹੈ।", doctor: "General Physician" }, "no": { recommendation: "ਇਹ ਇੱਕ ਆਮ ਜ਼ੁਕਾਮ ਹੋ ਸਕਦਾ ਹੈ। ਆਰਾਮ ਕਰੋ ਅਤੇ ਬਹੁਤ ਸਾਰੇ ਗਰਮ ਤਰਲ ਪੀਓ।", doctor: "General Physician" } } }, "no": { question: "ਕੀ ਤੁਹਾਨੂੰ ਕੋਈ ਧੱਫੜ ਜਾਂ ਗੰਭੀਰ ਸਿਰ ਦਰਦ ਹੈ?", options: { "yes": { recommendation: "ਧੱਫੜ ਜਾਂ ਗੰਭੀਰ ਸਿਰ ਦਰਦ ਦੇ ਨਾਲ ਬੁਖਾਰ ਲਈ ਤੁਰੰਤ ਡਾਕਟਰੀ ਸਹਾਇਤਾ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ।", doctor: "Neurologist" }, "no": { recommendation: "ਇਕੱਲੇ ਬੁਖਾਰ ਦੇ ਕਈ ਕਾਰਨ ਹੋ ਸਕਦੇ ਹਨ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੇ ਲੱਛਣਾਂ ਦੀ ਨਿਗਰਾਨੀ ਕਰੋ।", doctor: "General Physician" } } } } }, "ਖੰਘ": { question: "ਕੀ ਇਹ ਸੁੱਕੀ ਖੰਘ ਹੈ, ਜਾਂ ਬਲਗਮ ਵਾਲੀ ਹੈ?", options: { "dry": { question: "ਕੀ ਤੁਹਾਨੂੰ ਬੁਖਾਰ ਵੀ ਹੈ?", options: { "yes": { recommendation: "ਬੁਖਾਰ ਦੇ ਨਾਲ ਸੁੱਕੀ ਖੰਘ ਫਲੂ ਵਰਗੇ ਵਾਇਰਲ ਇਨਫੈਕਸ਼ਨ ਨਾਲ ਸਬੰਧਤ ਹੋ ਸਕਦੀ ਹੈ। ਆਰਾਮ ਅਤੇ ਹਾਈਡਰੇਸ਼ਨ ਮੁੱਖ ਹਨ।", doctor: "General Physician" }, "no": { recommendation: "ਸੁੱਕੀ ਖੰਘ ਐਲਰਜੀ ਜਾਂ ਜਲਣ ਕਾਰਨ ਹੋ ਸਕਦੀ ਹੈ। ਭਾਫ਼ ਲੈਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ ਅਤੇ ਹਾਈਡਰੇਟਿਡ ਰਹੋ।", doctor: "Pulmonologist" } } }, "with_phlegm": { question: "ਕੀ ਬਲਗਮ ਸਾਫ਼ ਹੈ, ਜਾਂ ਪੀਲਾ/ਹਰਾ ਹੈ?", options: { "clear": { recommendation: "ਸਾਫ਼ ਬਲਗਮ ਵਾਲੀ ਖੰਘ ਅਕਸਰ ਵਾਇਰਲ ਹੁੰਦੀ ਹੈ। ਆਰਾਮ ਕਰੋ ਅਤੇ ਹਾਈਡਰੇਟਿਡ ਰਹੋ।", doctor: "General Physician" }, "yellow/green": { recommendation: "ਪੀਲਾ ਜਾਂ ਹਰਾ ਬਲਗਮ ਬੈਕਟੀਰੀਆ ਦੀ ਲਾਗ ਦਾ ਸੁਝਾਅ ਦੇ ਸਕਦਾ ਹੈ।", doctor: "Pulmonologist" } } } } }, "ਸਿਰ ਦਰਦ": { question: "ਕੀ ਸਿਰ ਦਰਦ ਹਲਕਾ ਹੈ ਜਾਂ ਗੰਭੀਰ?", options: { "mild": { question: "ਕੀ ਤੁਸੀਂ ਤਣਾਅ ਮਹਿਸੂਸ ਕਰ ਰਹੇ ਹੋ ਜਾਂ ਤੁਹਾਡੀ ਨੀਂਦ ਘੱਟ ਗਈ ਹੈ?", options: { "yes": { recommendation: "ਹਲਕਾ ਸਿਰ ਦਰਦ ਅਕਸਰ ਤਣਾਅ ਜਾਂ ਨੀਂਦ ਦੀ ਕਮੀ ਕਾਰਨ ਹੁੰਦਾ ਹੈ। ਇੱਕ ਸ਼ਾਂਤ, ਹਨੇਰੇ ਕਮਰੇ ਵਿੱਚ ਆਰਾਮ ਕਰਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ।", doctor: "General Physician" }, "no": { recommendation: "ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਸੀਂ ਚੰਗੀ ਤਰ੍ਹਾਂ ਹਾਈਡਰੇਟਿਡ ਹੋ। ਕਈ ਵਾਰ ਡੀਹਾਈਡਰੇਸ਼ਨ ਸਿਰ ਦਰਦ ਦਾ ਕਾਰਨ ਬਣ ਸਕਦੀ ਹੈ।", doctor: "General Physician" } } }, "severe": { question: "ਕੀ ਗੰਭੀਰ ਸਿਰ ਦਰਦ ਦੇ ਨਾਲ ਚੱਕਰ ਆਉਣੇ, ਮਤਲੀ, ਜਾਂ ਰੋਸ਼ਨੀ ਪ੍ਰਤੀ ਸੰਵੇਦਨਸ਼ੀਲਤਾ ਹੈ?", options: { "yes": { recommendation: "ਇਨ੍ਹਾਂ ਲੱਛਣਾਂ (ਜਿਵੇਂ ਮਾਈਗਰੇਨ) ਦੇ ਨਾਲ ਗੰਭੀਰ ਸਿਰ ਦਰਦ ਲਈ ਡਾਕਟਰੀ ਮੁਲਾਂਕਣ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ।", doctor: "Neurologist" }, "no": { recommendation: "ਕੋਈ ਵੀ ਗੰਭੀਰ, ਲਗਾਤਾਰ ਸਿਰ ਦਰਦ ਗੰਭੀਰ ਸਥਿਤੀਆਂ ਤੋਂ ਇਨਕਾਰ ਕਰਨ ਲਈ ਡਾਕਟਰ ਨੂੰ ਮਿਲਣ ਦਾ ਇੱਕ ਕਾਰਨ ਹੈ।", doctor: "Neurologist" } } } } }, "ਲੱਤ ਦਰਦ": { question: "ਕੀ ਦਰਦ ਸੱਟ ਤੋਂ ਸ਼ੁਰੂ ਹੋਇਆ, ਜਾਂ ਆਪਣੇ ਆਪ?", options: { "from_injury": { recommendation: "ਸੱਟ ਤੋਂ ਹੋਣ ਵਾਲੇ ਦਰਦ ਦੀ ਜਾਂਚ ਕਿਸੇ ਮਾਹਰ ਤੋਂ ਕਰਵਾਉਣੀ ਚਾਹੀਦੀ ਹੈ।", doctor: "Orthopedic Specialist" }, "on_its_own": { recommendation: "ਬਿਨਾਂ ਸੱਟ ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲਾ ਦਰਦ ਕਈ ਕਾਰਨਾਂ ਕਰਕੇ ਹੋ ਸਕਦਾ ਹੈ, ਜਿਵੇਂ ਕਿ ਬਹੁਤ ਜ਼ਿਆਦਾ ਵਰਤੋਂ ਜਾਂ ਕੋਈ ਅੰਤਰੀਵ ਸਥਿਤੀ।", doctor: "General Physician" } } } }
};

const langCodeMap = { en: 'en-IN', hi: 'hi-IN', pa: 'pa-IN' };

// --- SVG ICONS ---
const Icon = ({ size, base64_svg, alt }) => (<img src={`data:image/svg+xml;base64,${base64_svg}`} style={{ width: size, height: size }} alt={alt} />);
const UserIcon = (props) => <Icon {...props} alt="User Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xOSAyMXYtMmMwLTIuMi0zLjEzLTQtNy00cy03IDEuOC03IDR2MiIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iNyIgcj0iNCIvPjwvc3ZnPg==" />;
// A corrected and verified version of your original icon
const HealthRecordIcon = (props) => <Icon {...props} alt="Health Record Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xNC41IDJIMi41QzEuNDUgMiAuNSAyLjkgLjUgNHYxNmMwIDEuMS45NSAyIDIuMDIgMmgxNC45NmMxLjA3IDAgMS45OC0uOSAyLTIuMDFWNy41WiIvPjxwYXRoIGQ9Ik0xNCAyVjhoNiIvPjxwYXRoIGQ9Ik0xMiAxOHYtNiIvPjxwYXRoIGQ9Ik05IDE1bDMgMyAzLTMiLz48L3N2Zz4=" />;
const CalendarIcon = (props) => <Icon {...props} alt="Calendar Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxyZWN0IHg9IjMiIHk9IjQiIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgcng9IjIiIHJ5PSIyIi8+PGxpbmUgeDE9IjE2IiB5MT0iMiIgeDI9IjE2IiB5Mj0iNiIvPjxsaW5lIHgxPSI4IiB5MT0iMiIgeDI9IjgiIHkyPSI2Ii8+PGxpbmUgeDE9IjMiIHkxPSIxMCIgeDI9IjIxIiB5Mj0iMTAiLz48L3N2Zz4=" />;
const BellIcon = (props) => <Icon {...props} alt="Alert Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik02IDhBTYgNiAwIDEgMCAxOCAzIFY4YTYgNiAwIDEgMCAtMTIgMHYwWm02IDR2NG0tNCAwdjRjMCAyLjggMi41IDUgNS41IDVoMUMxNi41IDIxIDE5IDE4LjggMTkgMTZ2LTRoLTQiLz48cGF0aCBkPSJtMiAyaDEuNSIvPjxwYXRoIGQ9Im0xOS41IDJoMS41Ii8+PC9zdmc+" />;
const SyringeIcon = (props) => <Icon {...props} alt="Syringe Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Im0xOCA2aDIiLz48cGF0aCBkPSJtMTMgMTNoMyIvPjxwYXRoIGQ9Im02LjUgNi41bC0zLjUgMy41bDExIDExbDMuNS0zLjUiLz48cGF0aCBkPSJtOCA4bDQgNCIvPjxwYXRoIGQ9Im0xNC41IDMuNWw2IDYiLz48cGF0aCBkPSJtMiAyMiA2LTYiLz48L3N2Zz4=" />;
const ClinicIcon = (props) => <Icon {...props} alt="Clinic Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xMiAxMy40NWE0LjUgNC41IDAgMSAwIDAtOSw0LjUgNC41IDAgMCAwIDAgOXoiLz48cGF0aCBkPSJNMjEgMTB2MmMwIDQtNi4wMiA3LTkgN3MtOS0zLTktN3YtMmMzLjI5LjgyIDYuNTIgMS4yNSA5IDEuMjUgMi41IDAgNS43NS0uNDUgOS0xLjI1elYxMnoiLz48cGF0aCBkPSJNMjEgNnYyYzAgMS4xLS45IDItMiAyaC0ybTYtNGgxLjVjMS40IDAgMi41IDEuMSAyLjUgMi41VjhhMi41IDIuNSAwIDAgMS01IDBoMS41Ii8+PHBhdGggZD0iTTMgNmgybTIgMGgtMi41QzMuNjUgNiAyLjUgNy4xIDIuNSA4LjVWMTAuNSIvPjwvc3ZnPg==" />;
const AiIcon = (props) => <Icon {...props} alt="AI Symptom Check Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xMiA4VjZoMmMxLjEgMCAyLS45IDItMlYyYzAtMS4xLS45LTItMi0ySDhjLTEuMSAwLTItLjktMi0ydjJjMC AxLjEuOSAyIDIgMmgzbS00IDJoNG01IDJoMi41YzEuNCAwIDIuNSAxLjEgMi41IDIuNVMxOS45IDE3IDE4LjUgMTdINW0xNCAwaDJtLTIgMmgtMiIvPjxwYXRoIGQ9Ik0xMiAxM2gtMnYtMmgyIi8+PHBhdGggZD0iTTcgOGgyTTcgMTFoMiIvPjxwYXRoIGQ9Ik0xNiA4aC0yIi8+PHBhdGggZD0iTTE2IDExaC0yIi8+PC9zdmc+" />;
const MicIcon = (props) => <Icon {...props} size="24" alt="Voice Input" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xMiAxYTMgMyAwIDAgMC0zIDN2OGEzIDMgMCAwIDAgNiAwVjRhMyAzIDAgMCAwLTMtM3oiLz48cGF0aCBkPSJNMTkgMTBhNyA3IDAgMCAxLTcgN20tNy03YTcgNyAwIDAgMSAxNC0uMDYiLz48bGluZSB4MT0iMTIiIHkxPSIxNyIgeDI9IjEyIiB5Mj0iMjMiLz48bGluZSB4MT0iOCIgeTE9IjIzIiB4Mj0iMTYiIHkyPSIyMyIvPjwvc3ZnPg=="/>
const SendIcon = (props) => <Icon {...props} size="24" alt="Send Message" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxsaW5lIHgxPSIyMiIgeTE9IjIiIHgyPSIxMSIgeTI9IjEzIi8+PHBvbHlnb24gcG9pbnRzPSIyMiAyIDIgMTUgOSA5IDIgMjIiLz48L3N2Zz4="/>
const MedicineIcon = (props) => <Icon {...props} alt="Medicine Icon" base64_svg="PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xMCAzSDhhMiAyIDAgMCAwLTIgMnYxNGMwIDEuMS45IDIgMiAyaDhhMiAyIDAgMCAwIDItMlY1SDIiLz48cGF0aCBkPSJtMTYgMmwtNCA0Ii8+PHBhdGggZD0ibTEyIDl2NiIvPjxwYXRoIGQ9Im05IDEyaDYiLz48L3N2Zz4=" />;


// --- DYNAMIC SCRIPT LOADER ---
const loadScript = (src, id) => {
    return new Promise((resolve, reject) => {
        if (document.getElementById(id)) return resolve();
        const script = document.createElement('script');
        script.id = id;
        script.src = src;
        script.async = true;
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
    });
};

const loadCss = (href, id) => {
    return new Promise((resolve, reject) => {
        if (document.getElementById(id)) return resolve();
        const link = document.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.href = href;
        link.onload = resolve;
        link.onerror = reject;
        document.head.appendChild(link);
    });
};

// --- COMPONENTS ---

const AuthScreen = ({ onLogin, onSignUp, lang, setLang }) => {
    const [authMode, setAuthMode] = useState('login');
    
    return (
        <div style={{...styles.container, overflowY: 'auto'}}>
              <h1 style={styles.loginAppName}>{translations[lang].appName}</h1>
            <div style={styles.languageSelector}>
                <button onClick={() => setLang('en')} style={{...styles.langButton, ...(lang === 'en' ? styles.langButtonActive : {})}}><span>English</span></button>
                <button onClick={() => setLang('pa')} style={{...styles.langButton, ...(lang === 'pa' ? styles.langButtonActive : {})}}><span>ਪੰਜਾਬੀ</span></button>
                <button onClick={() => setLang('hi')} style={{...styles.langButton, ...(lang === 'hi' ? styles.langButtonActive : {})}}><span>हिंदी</span></button>
            </div>
            {authMode === 'login' ? (
                <LoginScreen onLogin={onLogin} t={translations[lang]} setAuthMode={setAuthMode} />
            ) : (
                <SignUpScreen onSignUp={onSignUp} t={translations[lang]} setAuthMode={setAuthMode} />
            )}
        </div>
    );
};


const LoginScreen = ({ onLogin, t, setAuthMode }) => {
    const [healthId, setHealthId] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLoginClick = async () => {
        if (!healthId.trim()) return;
        setLoading(true);
        setError('');
        const result = await onLogin(healthId);
        if (!result.success) {
            setError(result.error || t.loginError);
        }
        setLoading(false);
    };

    return (
        <div style={styles.authFormContainer}>
            <h2 style={styles.loginTitle}>{t.loginTitle}</h2>
            <input style={styles.input} placeholder={t.healthIdLabel} value={healthId} onChange={(e) => setHealthId(e.target.value)} disabled={loading} />
            {error && <p style={styles.errorText}>{error}</p>}
            <button style={styles.button} onClick={handleLoginClick} disabled={loading}>
                <span style={styles.buttonText}>{loading ? t.loading : t.loginButton}</span>
            </button>
            <p style={styles.authToggleText}>{t.noAccount} <button style={styles.authToggleButton} onClick={() => setAuthMode('signup')}>{t.signUp}</button></p>
        </div>
    );
};

const SignUpScreen = ({ onSignUp, t, setAuthMode }) => {
    const [step, setStep] = useState('details');
    const [userDetails, setUserDetails] = useState({ name: '', age: '', aadhar_number: '', phone_number: '', current_address: '', current_district: '' });
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleDetailsChange = (field, value) => {
        setUserDetails(prev => ({...prev, [field]: value}));
    };

    const handleGetOtp = async () => {
        for (const key in userDetails) {
            if (!userDetails[key].trim()) {
                setError("All fields are required.");
                return;
            }
        }
        setLoading(true);
        setError('');

        const { data } = await supabase.from('patients').select('id').eq('aadhar_number', userDetails.aadhar_number).single();
        if (data) {
            setError(t.aadharExistsError);
            setLoading(false);
            return;
        }

        alert(t.otpSent);
        setStep('otp');
        setLoading(false);
    };

    const handleRegister = async () => {
        if (otp !== '123456') {
            setError("Invalid OTP. Please try again.");
            return;
        }
        setLoading(true);
        setError('');
        const result = await onSignUp(userDetails);
        if (result.success) {
            setSuccess(`${t.signupSuccess} ${result.healthId}`);
            setStep('success');
        } else {
            setError(result.error);
        }
        setLoading(false);
    };

    return (
        <ScreenTemplate title={t.signupTitle} onBack={() => setAuthMode('login')}>
            <div style={{padding: '0 20px 20px'}}>
                {error && <p style={styles.errorText}>{error}</p>}
                
                {step === 'success' && (
                    <div style={styles.successBox}>
                        <p style={styles.successText}>{success}</p>
                        <button style={styles.button} onClick={() => setAuthMode('login')}>
                            <span style={styles.buttonText}>{t.loginButton}</span>
                        </button>
                    </div>
                )}
                
                {step === 'details' && (
                    <>
                        <input style={styles.input} placeholder={t.fullNameLabel} value={userDetails.name} onChange={(e) => handleDetailsChange('name', e.target.value)} />
                        <input style={styles.input} type="number" placeholder={t.age} value={userDetails.age} onChange={(e) => handleDetailsChange('age', e.target.value)} />
                        <input style={styles.input} type="number" placeholder={t.aadharNumber} value={userDetails.aadhar_number} onChange={(e) => handleDetailsChange('aadhar_number', e.target.value)} />
                        <input style={styles.input} type="tel" placeholder={t.phoneNumber} value={userDetails.phone_number} onChange={(e) => handleDetailsChange('phone_number', e.target.value)} />
                        <input style={styles.input} placeholder={t.currentAddress} value={userDetails.current_address} onChange={(e) => handleDetailsChange('current_address', e.target.value)} />
                        <input style={styles.input} placeholder={t.currentDistrict} value={userDetails.current_district} onChange={(e) => handleDetailsChange('current_district', e.target.value)} />
                        <button style={styles.button} onClick={handleGetOtp} disabled={loading}>
                            <span style={styles.buttonText}>{loading ? t.loading : t.getOtpButton}</span>
                        </button>
                    </>
                )}

                {step === 'otp' && (
                        <>
                            <input style={styles.input} type="number" placeholder={t.otpLabel} value={otp} onChange={(e) => setOtp(e.target.value)} />
                            <button style={styles.button} onClick={handleRegister} disabled={loading}>
                                <span style={styles.buttonText}>{loading ? t.loading : t.verifyAndRegister}</span>
                            </button>
                        </>
                )}
            </div>
        </ScreenTemplate>
    );
};


const Dashboard = ({ user, t, setScreen }) => (
    <div style={styles.dashboard}>
        <h2 style={styles.welcomeText}>{t.welcome}, {user.name}!</h2>
        
        <button style={{...styles.button, marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center'}} onClick={() => setScreen('selectSpecialization')}>
            <span style={{fontSize: '24px', marginRight: '10px'}}>+</span>
            <span style={styles.buttonText}>{t.bookAppointment}</span>
        </button>

        <div style={styles.grid}>
            <button style={styles.gridItem} onClick={() => setScreen('records')}><HealthRecordIcon size={30} /><p style={styles.gridText}>{t.healthRecords}</p></button>
            <button style={styles.gridItem} onClick={() => setScreen('appointments')}><CalendarIcon size={30} /><p style={styles.gridText}>{t.myAppointments}</p></button>
            <button style={styles.gridItem} onClick={() => setScreen('aiChecker')}><AiIcon size={30} /><p style={styles.gridText}>{t.aiChecker}</p></button>
            <button style={styles.gridItem} onClick={() => setScreen('findClinic')}><ClinicIcon size={30} /><p style={styles.gridText}>{t.findClinic}</p></button>
            <button style={styles.gridItem} onClick={() => setScreen('findMedicine')}><MedicineIcon size={30} /><p style={styles.gridText}>{t.findMedicine}</p></button>
            <button style={styles.gridItem} onClick={() => setScreen('vaccinations')}><SyringeIcon size={30} /><p style={styles.gridText}>{t.vaccinations}</p></button>
            <button style={styles.gridItem} onClick={() => setScreen('alerts')}><BellIcon size={30} /><p style={styles.gridText}>{t.alerts}</p></button>
            <button style={styles.gridItem} onClick={() => setScreen('profile')}><UserIcon size={30} /><p style={styles.gridText}>{t.myProfile}</p></button>
        </div>
    </div>
);

const ScreenTemplate = ({ title, children, onBack, headerRight }) => (
    <div style={styles.screen}>
        <header style={styles.header}>
            <button onClick={onBack} style={styles.backButton}><span style={styles.backButtonText}>←</span></button>
            <h1 style={styles.headerTitle}>{title}</h1>
            <div style={{minWidth: 40, display: 'flex', justifyContent: 'flex-end'}}>
                {headerRight}
            </div>
        </header>
        <main style={styles.scrollContainer}>{children}</main>
    </div>
);

const HealthRecordsScreen = ({ user, t, onBack, lang }) => {
    const [activeTab, setActiveTab] = useState('history');
    return (
        <ScreenTemplate title={t.healthRecords} onBack={onBack}>
             <div style={styles.tabContainer}>
                <button onClick={() => setActiveTab('history')} style={{...styles.tab, ...(activeTab === 'history' ? styles.tabActive : {})}}>
                    <span style={{...styles.tabText, ...(activeTab === 'history' ? styles.tabTextActive : {})}}>{t.medicalHistory}</span>
                </button>
                <button onClick={() => setActiveTab('prescriptions')} style={{...styles.tab, ...(activeTab === 'prescriptions' ? styles.tabActive : {})}}>
                    <span style={{...styles.tabText, ...(activeTab === 'prescriptions' ? styles.tabTextActive : {})}}>{t.prescriptions}</span>
                </button>
                <button onClick={() => setActiveTab('reports')} style={{...styles.tab, ...(activeTab === 'reports' ? styles.tabActive : {})}}>
                    <span style={{...styles.tabText, ...(activeTab === 'reports' ? styles.tabTextActive : {})}}>{t.labReports}</span>
                </button>
            </div>
            {activeTab === 'history' && (user.medicalHistory || []).map(item => {
                const statusText = item.status === 'cured' ? t.cured : t.active;
                return (
                    <div key={item.id} style={styles.card}>
                        <div style={styles.cardRow}>
                           <h3 style={{...styles.cardTitle, marginBottom: 0}}>{item.condition}</h3>
                           <span style={{...styles.statusBadge, backgroundColor: item.status === 'cured' ? '#28a745' : '#ffc107' }}>
                               {statusText}
                           </span>
                        </div>
                        <p style={styles.cardText}>Date: {item.visit_date}</p>
                        <p style={styles.cardText}>Doctor: {item.doctor_name}</p>
                    </div>
                );
            })}
            {activeTab === 'prescriptions' && (user.prescriptions || []).map(item => (
                <div key={item.id} style={{...styles.card, ...styles.cardRow}}>
                    <div>
                        <h3 style={styles.cardTitle}>{item.title}</h3>
                        <p style={styles.cardText}>Date: {item.prescription_date}</p>
                    </div>
                    <a href={item.file_url} target="_blank" rel="noopener noreferrer" style={styles.viewReportButton}>
                        <span style={styles.viewReportButtonText}>{t.viewReport}</span>
                    </a>
                </div>
            ))}
            {activeTab === 'reports' && (user.labReports || []).map(item => (
                <div key={item.id} style={{...styles.card, ...styles.cardRow}}>
                    <div>
                        <h3 style={styles.cardTitle}>{item.report_name}</h3>
                        <p style={styles.cardText}>Date: {item.report_date}</p>
                    </div>
                    <a href={item.file_url} target="_blank" rel="noopener noreferrer" style={styles.viewReportButton}>
                        <span style={styles.viewReportButtonText}>{t.viewReport}</span>
                    </a>
                </div>
            ))}
        </ScreenTemplate>
    );
};

const VaccinationsScreen = ({ user, t, onBack }) => (
    <ScreenTemplate title={t.vaccinations} onBack={onBack}>
        <div style={styles.tableHeader}>
            <p style={styles.tableHeaderText}>Vaccine</p>
            <p style={{...styles.tableHeaderText, flex: 0.5, textAlign: 'center'}}>Dose</p>
            <p style={styles.tableHeaderText}>Date</p>
            <p style={{...styles.tableHeaderText, textAlign: 'right'}}>Status</p>
        </div>
        {(user.vaccinations || []).map(item => (
            <div key={item.id} style={styles.tableRow}>
                <p style={styles.tableCell}>{item.vaccine_name}</p>
                <p style={{...styles.tableCell, flex: 0.5, textAlign: 'center'}}>{item.dose_number}</p>
                <p style={styles.tableCell}>{item.vaccination_date}</p>
                <p style={{...styles.tableCell, textAlign: 'right', color: item.status === 'Completed' ? '#28a745' : '#dc3545'}}>
                    {item.status}
                </p>
            </div>
        ))}
    </ScreenTemplate>
);

const FindClinicScreen = ({ t, onBack }) => {
    const [location, setLocation] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [permissionState, setPermissionState] = useState('idle');
    const mapRef = React.useRef(null);
    const [clinicsLoading, setClinicsLoading] = useState(false);

    useEffect(() => {
        if (location && permissionState === 'granted' && !mapRef.current) {
            const L = window.L;
            if (L) {
                mapRef.current = L.map('map-container').setView([location.lat, location.lng], 13);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                }).addTo(mapRef.current);
                L.marker([location.lat, location.lng]).addTo(mapRef.current)
                    .bindPopup('Your Location').openPopup();
                fetchNearbyClinics(location.lat, location.lng, mapRef.current);
            }
        }
    }, [location, permissionState]);

    const fetchNearbyClinics = async (lat, lng, map) => {
        setClinicsLoading(true);
        const radius = 5000;
        const overpassQuery = `[out:json];(node["amenity"~"hospital|clinic|pharmacy"](around:${radius},${lat},${lng});way["amenity"~"hospital|clinic|pharmacy"](around:${radius},${lat},${lng});relation["amenity"~"hospital|clinic|pharmacy"](around:${radius},${lat},${lng}););out center;`;
        const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(overpassQuery)}`;
        try {
            const response = await fetch(url);
            const data = await response.json();
            const L = window.L;
            if (L && data.elements) {
                data.elements.forEach(element => {
                    const name = element.tags?.name || 'Clinic/Hospital';
                    const pos = element.center ? [element.center.lat, element.center.lon] : [element.lat, element.lon];
                    if (pos[0] && pos[1]) {
                         L.marker(pos).addTo(map).bindPopup(name);
                    }
                });
            }
        } catch (e) {
            setError("Could not fetch nearby clinics.");
        } finally {
            setClinicsLoading(false);
        }
    };

    const requestLocation = () => {
        if ("geolocation" in navigator) {
            setPermissionState('requesting');
            setLoading(true);
            setError('');
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({ lat: position.coords.latitude, lng: position.coords.longitude });
                    setPermissionState('granted');
                    setLoading(false);
                },
                () => {
                    setError(t.locationDenied);
                    setPermissionState('denied');
                    setLoading(false);
                }
            );
        } else {
            setError('Geolocation is not supported by this browser.');
            setPermissionState('denied');
        }
    };

    const renderContent = () => {
        if (permissionState === 'idle') {
            return (
                <div style={{...styles.centered, flexDirection: 'column'}}>
                    <p style={{marginBottom: '20px', padding: '0 20px'}}>{t.enableLocationPrompt}</p>
                    <button style={styles.button} onClick={requestLocation}>
                        <span style={styles.buttonText}>{t.enableLocationButton}</span>
                    </button>
                </div>
            );
        }
        if (loading || permissionState === 'requesting') {
            return <div style={styles.centered}><p>{t.gettingLocation}</p></div>;
        }
        if (error || permissionState === 'denied') {
            return <div style={{...styles.centered, padding: '0 20px'}}><p style={styles.errorText}>{error}</p></div>;
        }
        if (location && permissionState === 'granted') {
            return (
                <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
                    {clinicsLoading && <p style={{padding: '10px 20px', margin: 0, backgroundColor: '#e9ecef', textAlign: 'center', color: '#0056b3'}}>{t.findingClinics}</p>}
                    <div id="map-container" style={styles.mapFrame}></div>
                </div>
            );
        }
        return null;
    };

    return <ScreenTemplate title={t.findClinic} onBack={onBack}>{renderContent()}</ScreenTemplate>;
};

const getDistanceInKm = (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return Infinity;
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
};

const FindMedicineScreen = ({ t, onBack }) => {
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [sortedChemists, setSortedChemists] = useState([]);
    const mapInstanceRef = useRef(null);

    useEffect(() => {
        const initializeMapAndData = async () => {
            setLoading(true);
            setError('');
            if (!window.L) {
                setError("Map library failed to load.");
                setLoading(false);
                return;
            }

            try {
                const position = await new Promise((resolve, reject) => {
                    if (!("geolocation" in navigator)) {
                        reject(new Error('Geolocation is not supported.'));
                        return;
                    }
                    navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10000 });
                });
                const userCoords = { lat: position.coords.latitude, lng: position.coords.longitude };

                const { data: chemistsData, error: chemistsError } = await supabase
                    .from('chemists')
                    .select('id, pharmacy_name, address_line_1, city, pin_code, home_delivery_available, latitude, longitude')
                    .not('latitude', 'is', null)
                    .not('longitude', 'is', null);

                if (chemistsError) throw new Error('Could not fetch registered pharmacies.');

                if (chemistsData) {
                    const chemistsWithDistance = chemistsData.map(chemist => ({
                        ...chemist,
                        distance: getDistanceInKm(userCoords.lat, userCoords.lng, chemist.latitude, chemist.longitude)
                    })).sort((a, b) => a.distance - b.distance);
                    setSortedChemists(chemistsWithDistance);
                }

                if (!mapInstanceRef.current) {
                    const map = window.L.map('map-container-medicine').setView([userCoords.lat, userCoords.lng], 13);
                    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
                    mapInstanceRef.current = map;
                    setTimeout(() => map.invalidateSize(), 100);

                    window.L.marker([userCoords.lat, userCoords.lng]).addTo(map).bindPopup('Your Location').openPopup();

                    const chemistIcon = window.L.icon({
                        iconUrl: 'data:image/svg+xml;base64,' + btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#dc2626" width="32px" height="32px"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>'),
                        iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -32]
                    });

                    (chemistsData || []).forEach(chemist => {
                        if (chemist.latitude && chemist.longitude) {
                            const popupContent = `<b>${chemist.pharmacy_name}</b><br>${chemist.address_line_1}, ${chemist.city}<br>${chemist.home_delivery_available ? '🛵 Home Delivery' : ''}`;
                            window.L.marker([chemist.latitude, chemist.longitude], { icon: chemistIcon }).addTo(map).bindPopup(popupContent);
                        }
                    });
                }
            } catch (err) {
                if (err.code === 1) setError(t.locationDenied);
                else setError(err.message || 'An unexpected error occurred.');
            } finally {
                setLoading(false);
            }
        };

        initializeMapAndData();
        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
                mapInstanceRef.current = null;
            }
        };
    }, [t]);

    return (
        <ScreenTemplate title={t.findMedicine} onBack={onBack}>
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                {loading && <div style={styles.centered}><p>{t.loading}</p></div>}
                {error && <div style={{...styles.centered, padding: '0 20px' }}><p style={styles.errorText}>{error}</p></div>}
                
                <div id="map-container-medicine" style={{ height: '50%', flexShrink: 0, display: loading || error ? 'none' : 'block', backgroundColor: '#e9ecef' }}></div>
                
                {!loading && !error && (
                    <div style={{ flex: 1, overflowY: 'auto', paddingTop: '10px' }}>
                        {sortedChemists.map(chemist => (
                            <div key={chemist.id} style={{...styles.card, margin: '0 15px 15px 15px'}}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div style={{ flex: 1, paddingRight: '10px' }}>
                                        <h3 style={{...styles.cardTitle, marginBottom: '5px'}}>{chemist.pharmacy_name}</h3>
                                        <p style={{...styles.cardText, fontSize: '14px', lineHeight: '1.4'}}>{`${chemist.address_line_1}, ${chemist.city}`}</p>
                                        {chemist.home_delivery_available && (
                                            <p style={{fontSize: '14px', color: '#28a745', marginTop: '8px', fontWeight: '500', margin: 0}}>
                                                🛵 Home Delivery Available
                                            </p>
                                        )}
                                    </div>
                                    <div style={{textAlign: 'right'}}>
                                        <p style={{fontWeight: 'bold', fontSize: '16px', color: '#0056b3', margin: '0 0 5px 0'}}>
                                            {chemist.distance.toFixed(2)} km
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </ScreenTemplate>
    );
};


const SelectSpecializationScreen = ({ t, onBack, onSelectSpecialization }) => {
    const [specializations, setSpecializations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSpecializations = async () => {
            const { data, error } = await supabase
                .from('doctors')
                .select('specialization');

            if (!error && data) {
                const uniqueSpecs = [...new Set(data.map(item => item.specialization).filter(Boolean))];
                setSpecializations(uniqueSpecs);
            }
            setLoading(false);
        };
        fetchSpecializations();
    }, []);

    if(loading) return <ScreenTemplate title={t.selectSpecialization} onBack={onBack}><p style={styles.centered}>{t.loading}</p></ScreenTemplate>;

    return (
        <ScreenTemplate title={t.selectSpecialization} onBack={onBack}>
            <div style={{padding: '20px'}}>
                {specializations.map(spec => (
                    <button key={spec} style={{...styles.button, marginBottom: '15px'}} onClick={() => onSelectSpecialization(spec)}>
                        {spec}
                    </button>
                ))}
            </div>
        </ScreenTemplate>
    );
};


const DoctorListScreen = ({ t, onBack, onSelectDoctor, specialization, onBookGeneral }) => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDoctors = async () => {
            setLoading(true);
            let query = supabase.from('doctors').select('*');
            if (specialization) {
                query = query.eq('specialization', specialization);
            }
            const { data, error } = await query;
            
            if (error) console.error("Error fetching doctors", error);
            else setDoctors(data);
            setLoading(false);
        };
        fetchDoctors();
    }, [specialization]);

    if (loading) return <ScreenTemplate title={t.availableDoctors} onBack={onBack}><p style={styles.centered}>{t.loading}</p></ScreenTemplate>;

    return (
        <ScreenTemplate title={t.availableDoctors} onBack={onBack}>
            {doctors.length > 0 ? doctors.map(doctor => (
                <div key={doctor.id} style={styles.card}>
                    <div style={{...styles.cardRow, alignItems: 'center'}}>
                        <div style={{display: 'flex', alignItems: 'center'}}>
                             <span style={{...styles.availabilityDot, backgroundColor: doctor.is_available_now ? '#28a745' : '#dc3545'}}></span>
                            <div>
                                <h3 style={styles.cardTitle}>{doctor.name}</h3>
                                <p style={styles.cardText}>{doctor.specialization}</p>
                            </div>
                        </div>
                        <button 
                            style={{...styles.buttonSmall, ...( !doctor.is_available_now && styles.buttonDisabled )}} 
                            onClick={() => onSelectDoctor(doctor)}
                            disabled={!doctor.is_available_now}
                        >
                            <span style={styles.buttonTextSmall}>{t.bookNow}</span>
                        </button>
                    </div>
                    {!doctor.is_available_now && (
                        <p style={styles.notAvailableText}>{t.doctorNotAvailable}</p>
                    )}
                     {doctor.physical_hours && (
                        <div style={styles.physicalHoursInfo}>
                              <p><strong>{t.physicalHours}:</strong> {doctor.physical_hours}</p>
                        </div>
                      )}
                      {doctor.offline_consultation_timings && (
                        <div style={styles.physicalHoursInfo}>
                            <p><strong>{t.offlineTimings}:</strong> {doctor.offline_consultation_timings}</p>
                        </div>
                      )}
                      {doctor.virtual_consultation_timings && (
                        <div style={styles.physicalHoursInfo}>
                            <p><strong>{t.virtualTimings}:</strong> {doctor.virtual_consultation_timings}</p>
                        </div>
                      )}
                </div>
            )) : (
                <div style={{...styles.centered, flexDirection: 'column'}}>
                    <p style={{marginBottom: '20px'}}>{t.noDoctorsFound}</p>
                    <button style={styles.button} onClick={onBookGeneral}>
                        <span style={styles.buttonText}>{t.bookVideoConsultancy}</span>
                    </button>
                </div>
            )}
        </ScreenTemplate>
    );
};

const ProfileScreen = ({ user, t, onBack }) => {
    const [qrCodeDataUrl, setQrCodeDataUrl] = useState('');

    useEffect(() => {
        if (window.qrcode && user.unique_health_id) {
            try {
                const qr = window.qrcode(0, 'L');
                qr.addData(user.unique_health_id);
                qr.make();
                const dataUrl = qr.createDataURL(5, 5);
                setQrCodeDataUrl(dataUrl);
            } catch (error) {
                console.error("Failed to generate QR code:", error);
            }
        }
    }, [user.unique_health_id]);

    return (
        <ScreenTemplate title={t.myProfile} onBack={onBack}>
            <div style={styles.card}>
                <p style={styles.profileLabel}>{t.healthIdQrCode}</p>
                <div style={styles.qrCodeContainer}>
                    {qrCodeDataUrl ? (
                        <img src={qrCodeDataUrl} style={{ width: 180, height: 180 }} alt="Health ID QR Code" />
                    ) : <p>{t.loading}</p>}
                </div>
            </div>
            <div style={styles.card}>
                <p style={styles.profileLabel}>{t.name}</p>
                <p style={styles.profileValue}>{user.name}</p>
            </div>
            <div style={styles.card}>
                <p style={styles.profileLabel}>{t.age}</p>
                <p style={styles.profileValue}>{user.age}</p>
            </div>
             <div style={styles.card}>
                <p style={styles.profileLabel}>{t.currentDistrict}</p>
                <p style={styles.profileValue}>{user.current_district || 'N/A'}</p>
            </div>
            <div style={styles.card}>
                <p style={styles.profileLabel}>{t.uniqueId}</p>
                <p style={styles.profileValue}>{user.unique_health_id}</p>
            </div>
            <div style={styles.card}>
                <p style={styles.profileLabel}>{t.aadharNumber}</p>
                <p style={styles.profileValue}>{user.aadhar_number || 'N/A'}</p>
            </div>
            <div style={styles.card}>
                <p style={styles.profileLabel}>{t.phoneNumber}</p>
                <p style={styles.profileValue}>{user.phone_number || 'N/A'}</p>
            </div>
            <div style={styles.card}>
                <p style={styles.profileLabel}>{t.currentAddress}</p>
                <p style={styles.profileValue}>{user.current_address || 'N/A'}</p>
            </div>
        </ScreenTemplate>
    );
};

const AlertsScreen = ({ user, t, onBack, lang }) => (
    <ScreenTemplate title={t.alerts} onBack={onBack}>
        {(user.alerts || []).length > 0 ? (user.alerts || []).map(alert => (
            <div key={alert.id} style={styles.card}>
                <h3 style={styles.cardTitle}>{alert.title[lang] || alert.title.en}</h3>
                <p style={styles.cardText}>{alert.message[lang] || alert.message.en}</p>
                <hr style={styles.divider} />
                <h4 style={styles.precautionsTitle}>{t.precautions}</h4>
                <p style={{...styles.cardText, whiteSpace: 'pre-wrap'}}>{alert.precautions[lang] || alert.precautions.en}</p>
            </div>
        )) : (
            <div style={styles.centered}><p>No active health alerts.</p></div>
        )}
    </ScreenTemplate>
);

const MyAppointmentsScreen = ({ user, t, onBack }) => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('upcoming');
    const [inCall, setInCall] = useState(null);
    const [queueInfo, setQueueInfo] = useState({});

    const fetchAppointments = useCallback(async () => {
        if (!user || !user.id) {
            setLoading(false);
            return;
        }

        const { data, error } = await supabase
            .from('appointments')
            .select(`*, doctors ( name, specialization )`)
            .eq('patient_id', user.id)
            .order('created_at', { ascending: false });

        if (error) {
            console.error("Error fetching appointments:", error);
        } else {
            setAppointments(data);
            
            // Fetch queue information for each upcoming appointment
            const queuePromises = data
                .filter(appt => appt.status === 'waiting' || appt.status === 'confirmed')
                .map(async (appt) => {
                    const { data: queueData, error: queueError } = await supabase
                        .from('appointments')
                        .select('token_number, status')
                        .eq('doctor_id', appt.doctor_id)
                        .eq('appointment_date', appt.appointment_date)
                        .in('status', ['waiting', 'confirmed', 'in_progress'])
                        .order('token_number', { ascending: true });
                    
                    if (!queueError && queueData) {
                        const currentToken = queueData.find(a => a.status === 'in_progress')?.token_number;
                        const patientPosition = queueData.findIndex(a => a.token_number === appt.token_number);
                        const patientsAhead = Math.max(0, patientPosition);
                        
                        setQueueInfo(prev => ({
                            ...prev,
                            [appt.id]: {
                                currentToken,
                                patientsAhead,
                                estimatedWaitTime: patientsAhead * 15 // Assuming 15 minutes per consultation
                            }
                        }));
                    }
                });
            
            await Promise.all(queuePromises);
        }
        setLoading(false);
    }, [user]);

    useEffect(() => {
        fetchAppointments();

        if (!user || !user.id) return;

        const channel = supabase
            .channel('appointments-channel')
            .on('postgres_changes', { 
                event: '*', 
                schema: 'public', 
                table: 'appointments', 
                filter: `patient_id=eq.${user.id}`
             },
                (payload) => {
                    fetchAppointments();
                })
            .subscribe();

        // Refresh queue info every 30 seconds for real-time updates
        const interval = setInterval(() => {
            fetchAppointments();
        }, 30000);

        return () => {
            supabase.removeChannel(channel);
            clearInterval(interval);
        };

    }, [user, fetchAppointments]);
    
    if(inCall) {
        return <JitsiMeetScreen appointment={inCall} onCallEnd={() => setInCall(null)} userName={user.name} t={t} />
    }

    if (loading) return <ScreenTemplate title={t.myAppointments} onBack={onBack}><p style={styles.centered}>{t.loading}</p></ScreenTemplate>;

    const upcomingAppointments = appointments.filter(a => a.status === 'waiting' || a.status === 'in_progress' || a.status === 'confirmed');
    const pastAppointments = appointments.filter(a => a.status === 'completed' || a.status === 'cancelled');
    
    const appointmentsToShow = activeTab === 'upcoming' ? upcomingAppointments : pastAppointments;

    return (
        <ScreenTemplate title={t.myAppointments} onBack={onBack}>
             <div style={styles.tabContainer}>
                <button onClick={() => setActiveTab('upcoming')} style={{...styles.tab, ...(activeTab === 'upcoming' ? styles.tabActive : {})}}>
                    <span style={{...styles.tabText, ...(activeTab === 'upcoming' ? styles.tabTextActive : {})}}>{t.upcoming}</span>
                </button>
                <button onClick={() => setActiveTab('past')} style={{...styles.tab, ...(activeTab === 'past' ? styles.tabActive : {})}}>
                    <span style={{...styles.tabText, ...(activeTab === 'past' ? styles.tabTextActive : {})}}>{t.past}</span>
                </button>
            </div>
            
            {appointmentsToShow.length > 0 ? appointmentsToShow.map(appt => {
                const queueData = queueInfo[appt.id];
                return (
                    <div key={appt.id} style={styles.card}>
                        <h3 style={styles.cardTitle}>{appt.doctors.name}</h3>
                        <p style={styles.cardText}>{appt.doctors.specialization}</p>
                        <div style={{...styles.cardRow, marginTop: '10px'}}>
                            <p style={styles.cardText}>Date: {appt.appointment_date ? new Date(appt.appointment_date).toLocaleDateString() : 'N/A'}</p>
                            {appt.token_number && (
                                <span style={{...styles.statusBadge, backgroundColor: '#ffc107', color: '#212529'}}>
                                    Token: {appt.token_number}
                                </span>
                            )}
                        </div>
                        <p style={{...styles.cardText, marginTop: '10px'}}>Status: <span style={{fontWeight: 'bold', textTransform: 'capitalize'}}>{appt.status}</span></p>

                        {/* Queue Information for Upcoming Appointments */}
                        {activeTab === 'upcoming' && queueData && (
                            <div style={{marginTop: '15px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '8px', border: '1px solid #e9ecef'}}>
                                {queueData.currentToken && (
                                    <p style={{...styles.cardText, fontSize: '14px', marginBottom: '5px'}}>
                                        <span style={{fontWeight: 'bold', color: '#28a745'}}>Currently consulting:</span> Token {queueData.currentToken}
                                    </p>
                                )}
                                {appt.status === 'waiting' && queueData.patientsAhead > 0 && (
                                    <p style={{...styles.cardText, fontSize: '14px', marginBottom: '5px'}}>
                                        <span style={{fontWeight: 'bold', color: '#dc3545'}}>Patients ahead:</span> {queueData.patientsAhead}
                                    </p>
                                )}
                                {queueData.estimatedWaitTime > 0 && (
                                    <p style={{...styles.cardText, fontSize: '14px', marginBottom: '5px'}}>
                                        <span style={{fontWeight: 'bold', color: '#007bff'}}>Estimated wait time:</span> {queueData.estimatedWaitTime} minutes
                                    </p>
                                )}
                                {queueData.patientsAhead === 0 && appt.status === 'waiting' && (
                                    <p style={{...styles.cardText, fontSize: '14px', color: '#28a745', fontWeight: 'bold'}}>
                                        You're next in line!
                                    </p>
                                )}
                            </div>
                        )}

                        {/* --- MODIFIED LOGIC START --- */}
                        {activeTab === 'upcoming' && (
                            (appt.status === 'in_progress' && appt.google_meet_link) ? (
                                <button onClick={() => setInCall(appt)} style={{...styles.buttonSmall, backgroundColor: '#28a745', marginTop: '10px', display: 'inline-block'}}>
                                    <span style={styles.buttonTextSmall}>{t.joinMeeting}</span>
                                </button>
                            ) : (
                                <p style={{...styles.cardText, color: '#6c757d', fontSize: '12px', marginTop: '10px'}}>{t.waitingForDoctor}</p>
                            )
                        )}
                        {/* --- MODIFIED LOGIC END --- */}
                    </div>
                );
            }) : <p style={styles.centered}>You have no {activeTab} appointments.</p>}
        </ScreenTemplate>
    );
};
const JitsiMeetScreen = ({ appointment, onCallEnd, userName, t }) => {
    const jitsiContainerRef = useRef(null);
    const jitsiApiRef = useRef(null);

    useEffect(() => {
        if (jitsiContainerRef.current && !jitsiApiRef.current) {
            const domain = 'meet.jit.si';
            const options = {
                roomName: appointment.google_meet_link,
                width: '100%',
                height: '100%',
                parentNode: jitsiContainerRef.current,
                configOverwrite: { prejoinPageEnabled: false },
                interfaceConfigOverwrite: { TOOLBAR_BUTTONS: ['microphone', 'camera', 'hangup'] },
                userInfo: { displayName: userName }
            };
            jitsiApiRef.current = new window.JitsiMeetExternalAPI(domain, options);

            jitsiApiRef.current.addEventListener('videoConferenceLeft', () => {
                onCallEnd();
            });
        }

        return () => {
            if (jitsiApiRef.current) {
                jitsiApiRef.current.dispose();
                jitsiApiRef.current = null;
            }
        };
    }, [appointment.google_meet_link, userName, onCallEnd]);

    return (
        <ScreenTemplate title={`Call with ${appointment.doctors.name}`} onBack={onCallEnd}>
            <div ref={jitsiContainerRef} style={{flex: 1, height: '100%', width: '100%'}}></div>
        </ScreenTemplate>
    );
};

const AISymptomCheckerScreen = ({ t, onBack, lang, setLang, onSelectSpecialization }) => {
    const [view, setView] = useState('initial'); // 'initial', 'chat', 'directSelect'
    const [messages, setMessages] = useState([]);
    const [userInput, setUserInput] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [currentNode, setCurrentNode] = useState(null);
    
    const recognitionRef = useRef(null);
    const chatAreaRef = useRef(null);

    useEffect(() => {
        if (chatAreaRef.current) {
            chatAreaRef.current.scrollTop = chatAreaRef.current.scrollHeight;
        }
    }, [messages]);

    const addMessage = useCallback((text, sender, options = []) => {
        setMessages(prev => [...prev, { text, sender, options }]);
    }, []);

    const handleSubmit = useCallback(async (e, voiceInput = '') => {
        if(e) e.preventDefault();
        const finalInput = (userInput || voiceInput).trim();
        if (!finalInput || isThinking) return;

        addMessage(finalInput, 'user');
        setUserInput('');

        setTimeout(() => {
            const lowerInput = finalInput.toLowerCase();
            const availableSymptoms = Object.keys(symptomTree[lang]);
            const matchedSymptom = availableSymptoms.find(s => lowerInput.includes(s));
            if (matchedSymptom) {
                const node = symptomTree[lang][matchedSymptom];
                setCurrentNode(node);
                const options = Object.keys(node.options).map(key => ({type: 'option', key, text: t[key.toLowerCase()] || key }));
                addMessage(node.question, 'ai', options);
                return;
            }

            const availableBodyParts = Object.keys(bodyPartsMap[lang]);
            const matchedBodyPart = availableBodyParts.find(part => lowerInput.includes(part));
            if (matchedBodyPart) {
                const doctorKey = bodyPartsMap[lang][matchedBodyPart];
                const recommendationText = t.aiBodyPartRecommendation.replace("{{bodyPart}}", matchedBodyPart).replace("{{doctor}}", doctorList[lang][doctorKey]);
                addMessage(recommendationText, 'ai', [{ type: 'recommendation', doctorKey, text: t.aiConnectWith.replace("{{doctor}}", doctorList[lang][doctorKey]) }, { type: 'reset', text: t.aiStartOver }]);
                return;
            }
            
            getDoctorRecommendationFromAI(finalInput);
        }, 500);

    }, [userInput, isThinking, t, lang, addMessage]);

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.lang = langCodeMap[lang];
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;

            recognition.onstart = () => setIsListening(true);
            recognition.onend = () => setIsListening(false);
            recognition.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
            };
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                setUserInput(transcript);
                // Automatically submit after voice input
                handleSubmit(null, transcript);
            };
            recognitionRef.current = recognition;
        }
    }, [lang, handleSubmit]);

    const startChat = useCallback(() => {
        setView('chat');
        setMessages([]);
        addMessage(t.aiChatWelcome, 'ai');
    }, [t, addMessage]);

    const resetChecker = useCallback(() => {
        setView('initial');
        setMessages([]);
        setUserInput('');
        setIsThinking(false);
        setCurrentNode(null);
    }, []);

    const getDoctorRecommendationFromAI = useCallback(async (textInput) => {
        setIsThinking(true);
        addMessage(t.aiThinking, 'ai');

        const apiKey = "AIzaSyCkjszW2Y-GdyRMJvOveEx98I6kaQ2asJ8"; 
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;
        
        const systemPrompt = `You are an expert medical triaging AI. Your task is to analyze a user's described symptom and recommend the most appropriate medical specialist from a given list. Respond ONLY with the name of the specialist from the list. Do not add any other text or explanation.`;
        const specialistList = Object.keys(doctorList.en).join(', ');
        const userQuery = `Based on the symptom "${textInput}", which of the following specialists should be consulted? List: ${specialistList}.`;

        const payload = {
            contents: [{ parts: [{ text: userQuery }] }],
            systemInstruction: { parts: [{ text: systemPrompt }] },
        };

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) throw new Error(`API error: ${response.status}`);
            const result = await response.json();
            const recommendedDoctor = result.candidates?.[0]?.content?.parts?.[0]?.text.trim();
            const doctorKey = Object.keys(doctorList.en).find(key => key.toLowerCase() === recommendedDoctor?.toLowerCase());

            if (doctorKey) {
                const recommendationText = t.aiRecommendation.replace("{{doctor}}", doctorList[lang][doctorKey]);
                addMessage(recommendationText, 'ai', [{ type: 'recommendation', doctorKey, text: t.aiConnectWith.replace("{{doctor}}", doctorList[lang][doctorKey]) }, {type: 'reset', text: t.aiStartOver}]);
            } else {
                throw new Error("Unrecognized specialist returned.");
            }
        } catch (error) {
            console.error("AI recommendation failed:", error);
            addMessage(t.aiSymptomNotFound, 'ai', [{type: 'reset', text: t.aiStartOver}]);
        } finally {
            setIsThinking(false);
        }
    }, [t, lang, addMessage]);


    const handleOptionClick = (option) => {
        if (option.type === 'reset') {
            resetChecker();
            return;
        }
        if(option.type === 'recommendation') {
            onSelectSpecialization(option.doctorKey);
            return;
        }

        addMessage(option.text, 'user');
        const nextNode = currentNode.options[option.key];
        setCurrentNode(nextNode);

        setTimeout(() => {
            if (nextNode.doctor) {
                 addMessage(nextNode.recommendation, 'ai', [{ type: 'recommendation', doctorKey: nextNode.doctor, text: t.aiConnectWith.replace("{{doctor}}", doctorList[lang][nextNode.doctor]) }, { type: 'reset', text: t.aiStartOver }]);
            } else {
                const options = Object.keys(nextNode.options).map(key => ({ type: 'option', key, text: t[key.toLowerCase()] || key }));
                addMessage(nextNode.question, 'ai', options);
            }
        }, 500);
    };
    
    const toggleVoice = () => {
        if (isListening) {
            recognitionRef.current?.stop();
        } else {
            recognitionRef.current?.start();
        }
    };

    const renderContent = () => {
        switch (view) {
            case 'initial':
                return (
                    <div style={styles.aiCenteredContent}>
                        <h2 style={{ fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: '8px', textAlign: 'center' }}>{t.aiWelcomeTitle}</h2>
                        <p style={{ color: '#666', marginBottom: '32px', textAlign: 'center' }}>{t.aiWelcomeSubtitle}</p>
                        <button style={styles.aiInitialChoiceButton} onClick={startChat}>{t.aiSymptomsBtn}</button>
                        <button style={{...styles.aiInitialChoiceButton, backgroundColor: '#e5e7eb', color: '#1f2937'}} onClick={() => setView('directSelect')}>{t.aiDoctorBtn}</button>
                    </div>
                );
            case 'directSelect':
                 return (
                    <div style={{padding: '20px'}}>
                        <h2 style={{ fontSize: 18, fontWeight: '600', color: '#333', marginBottom: '16px', textAlign: 'center' }}>{t.aiDirectSelectionTitle}</h2>
                        <div style={styles.aiDoctorGrid}>
                            {Object.keys(doctorList.en).map(key => (
                                <button key={key} style={styles.aiDoctorButton} onClick={() => onSelectSpecialization(key)}>
                                    {doctorList[lang][key]}
                                </button>
                            ))}
                        </div>
                    </div>
                );
            case 'chat':
                const lastMessage = messages[messages.length - 1];
                const showOptions = lastMessage?.options?.length > 0;
                return (
                    <>
                        <div ref={chatAreaRef} style={styles.aiChatArea}>
                           {messages.map((msg, index) => (
                                <div key={index} style={{...styles.aiBubble, ...(msg.sender === 'user' ? styles.aiBubbleUser : styles.aiBubbleAi)}}>
                                    {msg.text}
                                </div>
                            ))}
                        </div>
                        <div style={styles.aiInputWrapper}>
                            {showOptions ? (
                                <div style={styles.aiOptionsContainer}>
                                    {lastMessage.options.map((opt, i) => (
                                        <button key={i} style={opt.type === 'recommendation' ? styles.aiRecommendButton : styles.aiOptionButton} onClick={() => handleOptionClick(opt)}>
                                            {opt.text}
                                        </button>
                                    ))}
                                </div>
                            ) : !isThinking ? (
                                <>
                                  <div style={styles.aiDisclaimer}>{t.aiDisclaimer}</div>
                                  <form onSubmit={handleSubmit} style={styles.aiInputContainer}>
                                      <input type="text" value={userInput} onChange={e => setUserInput(e.target.value)} style={styles.aiInput} placeholder={isListening ? "Listening..." : t.aiInputPlaceholder} disabled={isThinking} />
                                      {recognitionRef.current && (
                                           <button type="button" onClick={toggleVoice} style={{...styles.aiIconButton, backgroundColor: isListening ? '#ef4444' : '#fff'}}>
                                                <MicIcon color={isListening ? '#fff' : '#4b5563'}/>
                                           </button>
                                      )}
                                      <button type="submit" style={styles.aiIconButton} disabled={isThinking}>
                                          <SendIcon color="#fff"/>
                                      </button>
                                  </form>
                                </>
                            ): null}
                        </div>
                    </>
                );
        }
    };

    const languageSelector = (
        <select value={lang} onChange={e => setLang(e.target.value)} style={styles.aiLangSelector}>
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="pa">ਪੰਜਾਬੀ</option>
        </select>
    );

    return (
        <ScreenTemplate title={t.aiChecker} onBack={onBack} headerRight={languageSelector}>
            {renderContent()}
        </ScreenTemplate>
    );
};

// --- MAIN APP COMPONENT ---
export default function App() {
    const [user, setUser] = useState(null);
    const [lang, setLang] = useState('en');
    const [screen, setScreen] = useState('dashboard');
    const [appState, setAppState] = useState('loading');
    const [selectedSpecialization, setSelectedSpecialization] = useState(null);
    const [loadingMessage, setLoadingMessage] = useState('');

    const t = useMemo(() => translations[lang], [lang]);

    useEffect(() => {
        Promise.all([
            loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2', 'supabase-js-script'),
            loadScript('https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.js', 'qrcode-generator-script'),
            loadScript('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js', 'leaflet-js-script'),
            loadCss('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', 'leaflet-css'),
            loadScript('https://meet.jit.si/external_api.js', 'jitsi-api-script')
        ]).then(() => {
            if (window.supabase && window.qrcode && window.L && window.JitsiMeetExternalAPI) {
                supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
                setAppState('ready');
            } else {
                setAppState('error');
            }
        }).catch(() => setAppState('error'));
    }, []);

    const handleSignUp = async (patientDetails) => {
        const healthId = `SS-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        const dummyEmail = `${patientDetails.phone_number}@sehatsaathi.app`;
        const dummyPassword = `${patientDetails.aadhar_number}`;

        const { data, error: authError } = await supabase.auth.signUp({
            email: dummyEmail,
            password: dummyPassword,
        });

        if (authError) return { success: false, error: authError.message };

        if (data.user) {
            const { error: profileError } = await supabase.from('patients').insert({
                ...patientDetails,
                id: data.user.id,
                unique_health_id: healthId,
                email: dummyEmail
            });
            if (profileError) {
                return { success: false, error: profileError.message };
            }
            return { success: true, healthId: healthId };
        }
        return { success: false, error: "An unknown error occurred." };
    };

    const handleLogin = async (healthId) => {
        const trimmedHealthId = healthId.trim();
        const { data, error } = await supabase.from('patients').select('*').eq('unique_health_id', trimmedHealthId).single();
        
        if (error || !data) {
             return { success: false, error: "No patient found with this Health ID." };
        }
        
        const patientData = data;
        const patientId = patientData.id;

        const [
            { data: medicalHistory }, { data: prescriptions }, { data: labReports },
            { data: vaccinations }, { data: alerts }, { data: appointments }
        ] = await Promise.all([
            supabase.from('medical_history').select('*').eq('patient_id', patientId),
            supabase.from('prescriptions').select('*, doctors(name)').eq('patient_id', patientId),
            supabase.from('lab_reports').select('*').eq('patient_id', patientId),
            supabase.from('vaccinations').select('*').eq('patient_id', patientId),
            supabase.from('alerts').select('*').or(`location_tag.eq.All,location_tag.eq.${patientData.current_district || ''}`),
            supabase.from('appointments').select('*, doctors(name, specialization)').eq('patient_id', patientId)
        ]);

        const fullUserData = {
            ...patientData,
            medicalHistory: medicalHistory || [],
            prescriptions: prescriptions || [],
            labReports: labReports || [],
            vaccinations: vaccinations || [],
            alerts: alerts || [],
            appointments: appointments || []
        };
        
        setUser(fullUserData);
        return { success: true };
    };

    const handleLogout = () => {
        setUser(null);
        setScreen('dashboard');
    };

    const handleJoinQueue = async (doctor) => {
        setLoadingMessage('Joining queue...');
    
        const today = new Date().toISOString().split('T')[0];
    
        // Check if the user is already in an active queue for this doctor today
        const { data: existingAppointment, error: existingError } = await supabase
            .from('appointments')
            .select('id')
            .eq('patient_id', user.id)
            .eq('doctor_id', doctor.id)
            .eq('appointment_date', today)
            .in('status', ['waiting', 'in_progress', 'confirmed'])
            .single();
    
        if (existingError && existingError.code !== 'PGRST116') {
             setLoadingMessage('');
             alert('Error checking queue status. Please try again.');
             return;
        }

        if (existingAppointment) {
            setLoadingMessage('');
            alert("You are already in the queue for this doctor today.");
            setScreen('appointments');
            return;
        }
    
        // Get the latest token number for the doctor for today to determine the next token
        const { data: latestTokenData, error: tokenError } = await supabase
            .from('appointments')
            .select('token_number')
            .eq('doctor_id', doctor.id)
            .eq('appointment_date', today)
            .order('token_number', { ascending: false })
            .limit(1)
            .single();
    
        if (tokenError && tokenError.code !== 'PGRST116') { // PGRST116: "exact one row not found", which is okay
            setLoadingMessage('');
            alert('Error getting the latest token. Please try again.');
            return;
        }
    
        const nextToken = (latestTokenData?.token_number || 0) + 1;
    
        // Insert the new appointment with a 'waiting' status and the new token
        const { error: insertError } = await supabase
            .from('appointments')
            .insert({
                patient_id: user.id,
                doctor_id: doctor.id,
                appointment_time: new Date().toISOString(), // Timestamp of joining the queue
                status: 'waiting',
                token_number: nextToken,
                appointment_date: today, // Assumes 'appointment_date' column exists in your table
            });
    
        setLoadingMessage('');
    
        if (insertError) {
            alert('Could not join the queue. Please try again.');
        } else {
            alert(`Successfully joined the queue! Your token number is ${nextToken}.`);
            setScreen('appointments');
        }
    };


    const renderScreen = () => {
        switch (screen) {
            case 'records': return <HealthRecordsScreen user={user} t={t} onBack={() => setScreen('dashboard')} lang={lang} />;
            case 'vaccinations': return <VaccinationsScreen user={user} t={t} onBack={() => setScreen('dashboard')} />;
            case 'findClinic': return <FindClinicScreen t={t} onBack={() => setScreen('dashboard')} />;
            case 'findMedicine': return <FindMedicineScreen t={t} onBack={() => setScreen('dashboard')} />;
            case 'doctorList': 
                return <DoctorListScreen 
                            t={t} 
                            onBack={() => setScreen('selectSpecialization')} 
                            onSelectDoctor={handleJoinQueue}
                            specialization={selectedSpecialization}
                            onBookGeneral={() => { setSelectedSpecialization(null); setScreen('doctorList'); }}
                        />;
            case 'selectSpecialization':
                return <SelectSpecializationScreen 
                            t={t} 
                            onBack={() => setScreen('dashboard')}
                            onSelectSpecialization={(spec) => { setSelectedSpecialization(spec); setScreen('doctorList'); }}
                        />;
            case 'profile': return <ProfileScreen user={user} t={t} onBack={() => setScreen('dashboard')} />;
            case 'alerts': return <AlertsScreen user={user} t={t} onBack={() => setScreen('dashboard')} lang={lang}/>;
            case 'appointments': return <MyAppointmentsScreen user={user} t={t} onBack={() => setScreen('dashboard')} />;
            case 'aiChecker': return <AISymptomCheckerScreen t={t} lang={lang} setLang={setLang} onBack={() => setScreen('dashboard')} onSelectSpecialization={(spec) => { setSelectedSpecialization(spec); setScreen('doctorList'); }} />;
            default: return <Dashboard user={user} t={t} setScreen={setScreen} />;
        }
    };

    if (appState === 'loading' || loadingMessage) return <div style={{...styles.container, ...styles.centered}}><p>{loadingMessage || t.appLoading}</p></div>;
    if (appState === 'error') return <div style={{...styles.container, ...styles.centered}}><p style={{color: 'red'}}>{t.appError}</p></div>;

    return (
        <div style={{...styles.container}}>
            {user ? (
                <>
                    <header style={styles.mainHeader}>
                        <h1 style={styles.mainHeaderTitle}>{t.appName}</h1>
                        <button onClick={handleLogout} style={styles.logoutButton}><span style={styles.logoutButtonText}>{t.logout}</span></button>
                    </header>
                    <div style={styles.content}>{renderScreen()}</div>
                </>
            ) : (
                <AuthScreen onLogin={handleLogin} onSignUp={handleSignUp} lang={lang} setLang={setLang} />
            )}
        </div>
    );
}

// --- STYLES ---
const styles = {
    container: { 
        width: '100%', 
        maxWidth: '480px', 
        margin: '0 auto', 
        height: '100vh', 
        backgroundColor: '#f8f9fa', 
        fontFamily: 'sans-serif', 
        display: 'flex', 
        flexDirection: 'column', 
        boxShadow: '0 0 20px rgba(0,0,0,0.1)', 
        overflow: 'hidden',
        // Mobile-specific improvements
        WebkitOverflowScrolling: 'touch', // Smooth scrolling on iOS
        position: 'relative'
    },
    centered: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', padding: '20px', textAlign: 'center', fontSize: '18px', color: '#6c757d', },
    loginContainer: { flex: 1, display: 'flex', flexDirection: 'column', paddingTop: '20px', backgroundColor: '#fff', },
    loginAppName: { fontSize: '32px', fontWeight: 'bold', color: '#0056b3', textAlign: 'center', marginBottom: '40px', paddingTop: '20px'},
    languageSelector: { display: 'flex', justifyContent: 'center', marginBottom: '30px', },
    langButton: { padding: '8px 16px', margin: '0 5px', borderRadius: '20px', border: '1px solid #007bff', backgroundColor: 'transparent', cursor: 'pointer', color: '#007bff' },
    langButtonActive: { backgroundColor: '#007bff', color: '#fff'},
    loginTitle: { fontSize: '24px', fontWeight: '600', color: '#333', textAlign: 'center', marginBottom: '20px', },
    input: { 
        height: '50px', 
        borderColor: '#ddd', 
        borderWidth: '1px', 
        borderStyle: 'solid', 
        borderRadius: '8px', 
        padding: '0 15px', 
        marginBottom: '20px', 
        fontSize: '16px', // Prevents zoom on iOS
        color: '#333', 
        boxSizing: 'border-box', 
        width: '100%',
        // Mobile-specific improvements
        WebkitAppearance: 'none', // Removes iOS styling
        outline: 'none',
        touchAction: 'manipulation' // Prevents double-tap zoom
    },
    button: { 
        backgroundColor: '#007bff', 
        padding: '15px', 
        borderRadius: '8px', 
        alignItems: 'center', 
        border: 'none', 
        cursor: 'pointer', 
        width: '100%',
        // Mobile-specific improvements
        minHeight: '44px', // iOS recommended touch target size
        fontSize: '16px',
        touchAction: 'manipulation',
        WebkitTapHighlightColor: 'transparent' // Removes tap highlight on iOS
    },
    buttonText: { color: '#fff', fontSize: '18px', fontWeight: 'bold', },
    errorText: { color: 'red', textAlign: 'center', marginBottom: '10px', fontSize: '14px', },
    successText: { color: '#28a745', textAlign: 'center', fontWeight: 'bold', fontSize: '16px', },
    authFormContainer: { padding: '20px' },
    authToggleText: { textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#6c757d' },
    authToggleButton: { background: 'none', border: 'none', color: '#007bff', fontWeight: 'bold', cursor: 'pointer', padding: 0, fontSize: '14px' },
    mainHeader: { height: '60px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', backgroundColor: '#fff', borderBottom: '1px solid #dee2e6', flexShrink: 0 },
    mainHeaderTitle: { fontSize: '20px', fontWeight: 'bold', color: '#0056b3', margin: 0, },
    logoutButton: { background: 'none', border: 'none', cursor: 'pointer' },
    logoutButtonText: { fontSize: '16px', color: '#dc3545', fontWeight: '500', },
    content: { flex: 1, overflowY: 'auto', },
    dashboard: { padding: '20px', },
    welcomeText: { fontSize: '22px', fontWeight: '600', color: '#343a40', marginBottom: '20px', marginTop: 0, },
    grid: { 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '15px',
        // Mobile-specific improvements
        padding: '0 10px' // Add padding for better touch targets
    },
    gridItem: { 
        aspectRatio: '1 / 1', 
        backgroundColor: '#fff', 
        borderRadius: '15px', 
        padding: '10px', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center', 
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)', 
        cursor: 'pointer', 
        textAlign: 'center', 
        border: 'none',
        // Mobile-specific improvements
        minHeight: '80px', // Ensure adequate touch target
        touchAction: 'manipulation',
        WebkitTapHighlightColor: 'transparent'
    },
    gridText: { fontSize: '12px', fontWeight: '600', color: '#495057', margin: '8px 0 0 0', },
    screen: { display: 'flex', flexDirection: 'column', height: '100%', },
    header: { height: '60px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: '0 10px', flexShrink: 0, borderBottom: '1px solid #dee2e6', },
    headerTitle: { fontSize: '20px', fontWeight: 'bold', color: '#343a40', margin: 0, flex: 1, textAlign: 'center' },
    backButton: { width: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer' },
    backButtonText: { fontSize: '24px', color: '#007bff', },
    scrollContainer: { padding: '0', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column' },
    card: { 
        backgroundColor: '#fff', 
        borderRadius: '10px', 
        padding: '15px', 
        marginBottom: '15px', 
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)', 
        margin: '20px 20px 0 20px',
        // Mobile-specific improvements
        fontSize: '16px', // Better readability on mobile
        lineHeight: '1.4'
    },
    cardRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' },
    cardTitle: { fontSize: '18px', fontWeight: 'bold', color: '#343a40', marginBottom: '10px', marginTop: 0, },
    cardText: { fontSize: '16px', color: '#6c757d', lineHeight: 1.5, margin: 0, },
    tabContainer: { display: 'flex', marginBottom: '20px', backgroundColor: '#e9ecef', borderRadius: '8px', margin: '20px 20px 0 20px' },
    tab: { flex: 1, padding: '12px 0', textAlign: 'center', borderRadius: '8px', border: 'none', background: 'none', cursor: 'pointer' },
    tabActive: { backgroundColor: '#007bff', },
    tabText: { fontSize: '14px', fontWeight: '600', color: '#495057', },
    tabTextActive: { color: '#fff', },
    viewReportButton: { backgroundColor: '#007bff', padding: '8px 12px', borderRadius: '5px', border: 'none', cursor: 'pointer', textDecoration: 'none' },
    viewReportButtonText: { color: '#fff', fontWeight: 'bold', },
    tableHeader: { display: 'flex', paddingBottom: '10px', borderBottom: '2px solid #dee2e6', marginBottom: '10px', margin: '20px 20px 10px 20px' },
    tableHeaderText: { flex: 1, fontWeight: 'bold', color: '#495057', fontSize: '14px', margin: 0, },
    tableRow: { display: 'flex', padding: '15px 20px', borderBottom: '1px solid #e9ecef', alignItems: 'center', },
    tableCell: { flex: 1, fontSize: '14px', color: '#212529', margin: 0, },
    mapFrame: { width: '100%', height: '100%', border: 'none', flex: 1 },
    profileLabel: { fontSize: '14px', color: '#6c757d', margin: '0 0 5px 0', },
    profileValue: { fontSize: '18px', color: '#212529', fontWeight: '600', margin: 0, },
    qrCodeContainer: { display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px 0 10px 0', },
    divider: { border: 'none', borderTop: '1px solid #e9ecef', margin: '15px 0' },
    precautionsTitle: { fontSize: '16px', fontWeight: 'bold', color: '#343a40', marginBottom: '8px', marginTop: 0, },
    statusBadge: { padding: '4px 10px', borderRadius: '12px', color: '#fff', fontSize: '12px', fontWeight: 'bold', textTransform: 'capitalize' },
    buttonSmall: { backgroundColor: '#007bff', padding: '8px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer' },
    buttonTextSmall: { color: '#fff', fontSize: '14px', fontWeight: 'bold' },
    slotContainer: { display: 'flex', flexWrap: 'wrap', gap: '10px' },
    slotButton: { padding: '10px 15px', borderRadius: '8px', border: '1px solid #007bff', backgroundColor: '#fff', color: '#007bff', cursor: 'pointer' },
    slotButtonSelected: { backgroundColor: '#007bff', color: '#fff' },
    successBox: { padding: '20px', border: '1px solid #28a745', borderRadius: '8px', backgroundColor: '#f0fff4' },
    availabilityDot: { width: '10px', height: '10px', borderRadius: '50%', marginRight: '10px' },
    physicalHoursInfo: { marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #e9ecef', fontSize: '12px', color: '#495057' },
    notAvailableText: { color: '#dc3545', fontSize: '12px', fontWeight: 'bold', marginTop: '8px' },
    buttonDisabled: { backgroundColor: '#6c757d', cursor: 'not-allowed' },
    // AI Checker Styles
    aiCenteredContent: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '32px' },
    aiInitialChoiceButton: { width: '100%', backgroundColor: '#3b82f6', color: 'white', fontWeight: 'bold', padding: '16px', borderRadius: '8px', marginBottom: '16px', border: 'none', cursor: 'pointer', fontSize: '16px' },
    aiDoctorGrid: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' },
    aiDoctorButton: { backgroundColor: '#e5e7eb', color: '#1f2937', fontWeight: '600', padding: '8px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '14px' },
    aiChatArea: { flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column' },
    aiBubble: { maxWidth: '80%', padding: '12px', borderRadius: '12px', marginBottom: '12px', animation: 'pop-in 0.3s ease-out', wordWrap: 'break-word' },
    aiBubbleUser: { backgroundColor: '#3b82f6', color: 'white', alignSelf: 'flex-end', borderBottomRightRadius: '0' },
    aiBubbleAi: { backgroundColor: '#e5e7eb', color: '#1f2937', alignSelf: 'flex-start', borderBottomLeftRadius: '0' },
    aiInputWrapper: { padding: '16px', borderTop: '1px solid #dee2e6' },
    aiOptionsContainer: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' },
    aiOptionButton: { backgroundColor: '#dbeafe', color: '#1e40af', fontWeight: '600', padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer' },
    aiRecommendButton: { width: '100%', marginTop: '10px', backgroundColor: '#16a34a', color: 'white', fontWeight: 'bold', padding: '12px', borderRadius: '8px', border: 'none', cursor: 'pointer' },
    aiDisclaimer: { fontSize: '12px', textAlign: 'center', color: '#dc3545', marginBottom: '8px', padding: '8px', backgroundColor: '#fee2e2', borderRadius: '8px' },
    aiInputContainer: { display: 'flex', alignItems: 'center', gap: '8px' },
    aiInput: { flex: 1, padding: '12px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '16px' },
    aiIconButton: { padding: '12px', borderRadius: '8px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#3b82f6' },
    aiLangSelector: { padding: '6px 10px', borderRadius: '8px', border: '1px solid #d1d5db', backgroundColor: '#f9fafb', fontSize: '14px'},
};