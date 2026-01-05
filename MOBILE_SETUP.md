# Mobile Setup Guide for Sehat Saathi Patient Portal

## 🚀 Quick Setup with Ngrok

### 1. Install Ngrok
```bash
# Download from https://ngrok.com/download
# Or install via package manager
npm install -g ngrok
# or
brew install ngrok  # macOS
```

### 2. Start the Patient Portal
```bash
# Navigate to project directory
cd C:\Users\acer\Desktop\sih2025

# Start the development server
npm run dev
# or if using Vite
npx vite
```

### 3. Expose with Ngrok
```bash
# In a new terminal, expose port 5173 (or your dev server port)
ngrok http 5173

# You'll get a public URL like: https://abc123.ngrok.io
```

### 4. Access on Mobile
- Open the ngrok URL on your phone's browser
- The app is now optimized for mobile use!

## 📱 Mobile Features Implemented

### ✅ Responsive Design
- **Max width**: 480px (perfect for phones)
- **Touch-friendly**: 44px minimum touch targets
- **Smooth scrolling**: iOS-optimized scrolling
- **No zoom**: Prevents accidental zoom on inputs

### ✅ Mobile-Specific Optimizations
- **Viewport meta tag**: Proper mobile rendering
- **iOS compatibility**: WebKit optimizations
- **Touch actions**: Prevents double-tap zoom
- **Tap highlights**: Removed for cleaner UI

### ✅ Enhanced User Experience
- **Queue information**: Real-time wait times
- **Current token display**: Shows who's being consulted
- **Estimated wait time**: Based on queue position
- **Auto-refresh**: Updates every 30 seconds

## 🔧 Configuration Options

### Custom Port (if needed)
```bash
# If your dev server runs on different port
ngrok http 3000  # Replace 3000 with your port
```

### HTTPS Only
```bash
# Force HTTPS (recommended for production)
ngrok http 5173 --scheme=https
```

### Custom Subdomain (Pro feature)
```bash
# Use custom subdomain (requires paid ngrok)
ngrok http 5173 --subdomain=sehat-saathi
```

## 📊 Performance Tips

### 1. Network Optimization
- **Real-time updates**: Efficient Supabase subscriptions
- **Minimal data**: Only fetch necessary information
- **Caching**: Browser caching for static assets

### 2. Mobile Performance
- **Touch optimization**: Large touch targets
- **Smooth animations**: Hardware-accelerated
- **Fast loading**: Optimized bundle size

## 🛠️ Troubleshooting

### Common Issues

#### 1. Ngrok Connection Failed
```bash
# Check if ngrok is authenticated
ngrok config check

# Re-authenticate if needed
ngrok authtoken YOUR_TOKEN
```

#### 2. Mobile Not Loading
- Check ngrok URL is accessible
- Ensure HTTPS is working
- Clear browser cache on mobile

#### 3. Real-time Updates Not Working
- Check Supabase connection
- Verify network connectivity
- Check browser console for errors

## 📱 Testing Checklist

- [ ] App loads on mobile browser
- [ ] Touch interactions work smoothly
- [ ] Queue information displays correctly
- [ ] Real-time updates work
- [ ] Video calls function properly
- [ ] Forms are easy to fill on mobile
- [ ] Navigation is intuitive

## 🔒 Security Notes

- **HTTPS**: Always use HTTPS in production
- **Authentication**: Supabase handles secure auth
- **Data**: All data encrypted in transit
- **Privacy**: No sensitive data stored locally

## 📞 Support

For issues with:
- **Ngrok**: Check ngrok documentation
- **Mobile UI**: Verify viewport settings
- **Real-time**: Check Supabase connection
- **Performance**: Monitor network tab

---

**Ready to deploy!** Your patient portal is now mobile-optimized and ready for ngrok hosting! 🎉
