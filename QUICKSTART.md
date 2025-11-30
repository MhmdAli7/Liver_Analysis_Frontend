# Quick Start Guide - Liver Health Analysis Suite

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd "C:\Users\user\Desktop\Courses\Masters Project\frontend"
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The application will open at: **http://localhost:5173**

### Step 3: Ensure Backend is Running
Make sure your Flask API is running on:
```
http://127.0.0.1:5000
```

## 📱 Application Features

### 1. Home Page
- Professional landing page with feature overview
- Quick navigation to all tools
- Medical-grade design aesthetic

### 2. Risk Calculator (`/risk-calculator`)
**How to use:**
1. Fill in all form fields (11 fields total):
   - Personal Info: Age, Gender, BMI
   - Lifestyle: Smoking, Alcohol Consumption
   - Medical History: Diabetes, Hypertension, Family History, Cirrhosis, Hepatitis B, Hepatitis C
2. Click "Calculate Risk"
3. View results with probability percentage and risk level
4. If High Risk (>50%): A special alert will suggest trying CT Analysis

### 3. CT Scan Analysis (`/ct-analysis`)
**How to use:**
1. Upload a CT scan image:
   - Drag & drop into the upload zone, OR
   - Click to browse and select file
2. Supported formats: PNG, JPEG, DICOM
3. Max file size: 10MB
4. Click "Analyze CT Scan"
5. View segmented result side-by-side with original

### 4. History (`/history`)
**Features:**
- View all past analyses
- Filter by type (All / Risk Assessments / CT Scans)
- See detailed information for each entry
- Delete individual items or clear all history
- Statistics dashboard showing totals

## 🎨 UI/UX Highlights

### Design Elements
- **Color Scheme**: Teal/Blue medical palette
- **Typography**: Clean, professional fonts
- **Animations**: Smooth transitions and hover effects
- **Responsive**: Works on mobile, tablet, and desktop

### Smart Features
1. **High-Risk Alert**: Automatic suggestion to use CT Analysis
2. **Toast Notifications**: Success/error messages
3. **Loading States**: Spinners during API calls
4. **Form Validation**: All fields required before submission
5. **Persistent History**: Saved for 30 days in cookies

## 🔧 Troubleshooting

### Issue: Port Already in Use
If port 5173 is busy:
```bash
npm run dev -- --port 3000
```

### Issue: API Connection Error
1. Verify Flask backend is running on `http://127.0.0.1:5000`
2. Check for CORS configuration in backend
3. Look for error messages in browser console (F12)

### Issue: Blank Page
1. Check browser console for errors
2. Ensure all dependencies are installed: `npm install`
3. Clear browser cache and reload

### Issue: Tailwind Styles Not Working
```bash
# Reinstall Tailwind
npm install -D tailwindcss postcss autoprefixer
```

## 📊 Sample Data for Testing

### Risk Calculator Test Data
```javascript
Age: 55
Gender: Male
BMI: 28.5
Smoking: Current
Alcohol: Regular
Diabetes: Yes
Hypertension: No
Family History: Yes
Cirrhosis: No
Hepatitis B: Negative
Hepatitis C: Negative
```

## 🛠️ Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📂 Key Files to Know

- `src/App.jsx` - Main app with routing
- `src/services/api.js` - API calls to Flask backend
- `src/utils/historyManager.js` - Cookie storage logic
- `tailwind.config.js` - Design system configuration
- `src/index.css` - Global styles and animations

## 🎯 Key Features Implementation

### API Integration
All API calls are in `src/services/api.js`:
- `predictRisk(data)` - Risk assessment
- `segmentImage(file)` - CT segmentation
- `healthCheck()` - Check backend status

### History Storage
Uses `js-cookie` library:
- Saves up to 20 most recent items
- 30-day expiration
- Includes timestamps and full result data

### Smart Navigation
- High-risk results trigger alert
- Direct button to CT Analysis
- Persistent navigation bar

## ✨ Next Steps

1. **Test Risk Calculator**: Use sample data above
2. **Upload CT Scan**: Use a test medical image
3. **Check History**: View saved results
4. **Explore UI**: Try mobile view (resize browser)

## 📞 Support

For issues or questions:
- Check browser console (F12) for errors
- Verify backend API is responding
- Review README.md for detailed documentation

---

**Enjoy using the Liver Health Analysis Suite!** 🏥
