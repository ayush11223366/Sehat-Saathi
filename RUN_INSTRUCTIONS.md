# How to Run the Patient Portal

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn

## Step-by-Step Instructions

### 1. Install Dependencies
Open terminal in the project root and run:
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```

### 3. Access the Application
- The app will start on **HTTPS** (required for geolocation features)
- Open your browser and go to: **https://localhost:3000**
- You may see a security warning (this is normal for local HTTPS) - click "Advanced" → "Proceed to localhost"

### 4. Test the Application

#### Login Flow:
1. You'll see the login screen with language options (English, Hindi, Punjabi)
2. Enter a Health ID to login (if you have one)
3. Or click "Sign Up" to register a new patient

#### Sign Up Flow:
1. Click "Sign Up" on the login screen
2. Fill in all required fields:
   - Full Name
   - Age
   - Aadhar Number
   - Phone Number
   - Current Address
   - Current District
3. Click "Get OTP"
4. Enter OTP: **123456** (demo OTP)
5. Click "Verify & Register"
6. You'll receive a Unique Health ID - save this for login!

#### Dashboard Features:
Once logged in, you can access:
- **Book Appointment** - Join doctor queues
- **My Health Records** - View medical history, prescriptions, lab reports
- **My Appointments** - See queue status and join video calls
- **AI Symptom Check** - Get doctor recommendations
- **Find Clinic** - Locate nearby hospitals (requires location permission)
- **Find Medicine** - Find nearby pharmacies
- **Vaccinations** - View vaccination records
- **Health Alerts** - District-specific health alerts
- **My Profile** - View profile and Health ID QR code

## Troubleshooting

### Port Already in Use
If port 3000 is busy, edit `vite.config.js` and change the port:
```javascript
port: 3001, // or any available port
```

### HTTPS Certificate Warning
This is normal for local development. The app uses HTTPS because:
- Geolocation API requires secure context
- Video calling features need HTTPS

### Scripts Not Loading
- Check browser console for errors
- Make sure you're accessing via **https://** not http://
- Clear browser cache and reload

### Supabase Connection Issues
- Check your internet connection
- Verify Supabase credentials in `frontend/src/utils/constants.js`
- Check browser console for API errors

## Development Tips

1. **Hot Reload**: Changes to components will auto-reload
2. **Browser DevTools**: Use F12 to see console logs and debug
3. **Network Tab**: Check API calls to Supabase
4. **Mobile Testing**: Use browser dev tools device emulation or access from mobile device on same network

## Next Steps After Testing

Once you've verified everything works:
1. Test all major features
2. Check mobile responsiveness
3. Verify multi-language support
4. Test video calling (requires appointment in progress)
5. Test location features (requires browser permission)

## Need Help?

- Check browser console for errors
- Verify all dependencies are installed: `npm list`
- Make sure Node.js version is compatible: `node --version`

