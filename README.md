# Liver Health Analysis Suite

A modern, professional web application for liver cancer risk assessment and tumor detection using AI-powered analysis tools.

## 🎯 Features

### 1. **Risk Calculator**
- Comprehensive clinical data assessment
- Multi-factor risk analysis (age, gender, BMI, lifestyle, medical history)
- Real-time probability calculation
- Smart alert system for high-risk cases
- Automatic redirect to CT analysis for high-risk patients

### 2. **CT Scan Analysis**
- Drag-and-drop file upload
- AI-powered tumor segmentation
- Side-by-side comparison (original vs. segmented)
- Support for PNG, JPEG, and DICOM formats
- Real-time processing with loading indicators

### 3. **History Management**
- Persistent storage using cookies
- Filter by analysis type (Risk Assessment / CT Scans)
- Detailed view of past results
- Delete individual entries or clear all
- Statistics summary dashboard

## 🛠️ Tech Stack

- **Build Tool**: Vite
- **Framework**: React 18
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **State Management**: React Hooks (useState)
- **Storage**: js-cookie

## 📋 Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn
- Backend API running on `http://127.0.0.1:5000`

## 🚀 Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx       # Navigation bar with routing
│   │   ├── Toast.jsx        # Notification component
│   │   └── LoadingSpinner.jsx
│   ├── pages/               # Main application pages
│   │   ├── Home.jsx         # Landing page
│   │   ├── RiskCalculator.jsx   # Risk assessment form
│   │   ├── CTAnalysis.jsx   # CT scan upload & analysis
│   │   └── History.jsx      # Analysis history viewer
│   ├── services/            # API integration
│   │   └── api.js           # Axios service layer
│   ├── utils/               # Utility functions
│   │   └── historyManager.js    # Cookie-based history storage
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles + Tailwind
├── public/                  # Static assets
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Design System

### Color Palette
- **Primary (Teal)**: Medical-grade professional look
  - 500: `#14b8a6`
  - 600: `#0d9488`
  - 700: `#0f766e`
- **Grays**: Clean, modern UI
- **Accent Colors**: Risk indicators (Red, Yellow, Green)

### Components
- **Cards**: Rounded corners, subtle shadows
- **Buttons**: Primary and secondary styles
- **Forms**: Clean input fields with focus states
- **Alerts**: Color-coded risk levels

## 🔌 API Integration

### Backend Endpoints

#### 1. Risk Prediction
```javascript
POST /api/predict-risk
Content-Type: application/json

{
  "age": 55,
  "gender": "Male",
  "bmi": 28.5,
  "smoking": "Current",
  "alcohol_consumption": "Regular",
  "diabetes": "Yes",
  "hypertension": "No",
  "family_history": "Yes",
  "cirrhosis": "No",
  "hepatitis_b": "Negative",
  "hepatitis_c": "Negative"
}

Response:
{
  "status": "success",
  "prediction": {
    "probability": 0.85,
    "risk_level": "High"
  }
}
```

#### 2. CT Segmentation
```javascript
POST /api/segment
Content-Type: multipart/form-data

FormData: { file: <CT_SCAN_IMAGE> }

Response:
{
  "status": "success",
  "image_base64": "iVBORw0KG..."
}
```

## 💾 Data Storage

### Cookie-Based History
- **Cookie Name**: `liver_health_history`
- **Expiration**: 30 days
- **Max Items**: 20 most recent
- **Structure**:
  ```javascript
  {
    id: 1701234567890,
    type: "risk_assessment" | "ct_segmentation",
    timestamp: "2025-11-27T00:00:00.000Z",
    // Risk Assessment specific:
    probability: 0.85,
    risk_level: "High",
    formData: { age, gender, bmi, ... },
    // CT Scan specific:
    image_base64: "...",
    original_filename: "scan.png"
  }
  ```

## 🚨 Error Handling

- **Network Errors**: Toast notifications with retry options
- **Validation Errors**: Inline form validation
- **API Offline**: Graceful error messages
- **File Upload**: Size and type validation (max 10MB)

## 📱 Responsive Design

- **Mobile**: Optimized touch targets, hamburger menu
- **Tablet**: Adaptive grid layouts
- **Desktop**: Full feature set with multi-column layouts

## 🔒 Security & Privacy

- Client-side only storage (cookies)
- No sensitive data transmitted without encryption
- Form validation before submission
- CORS-ready API configuration

## 🎯 Smart Features

### High-Risk Alert System
When risk probability > 50%:
- Prominent alert card appears
- Direct navigation button to CT Analysis
- Suggested next steps
- Color-coded risk indicators

### File Upload
- Drag-and-drop support
- Visual feedback during drag
- File type validation
- Size limit enforcement
- Preview before analysis

## 🧪 Development

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Environment Variables
Create a `.env` file if you need to customize the API URL:
```
VITE_API_BASE_URL=http://127.0.0.1:5000
```

## 📝 Medical Disclaimer

⚠️ **Important**: This application is for educational and research purposes only. Results should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of qualified health providers with any questions regarding a medical condition.

## 🤝 Contributing

This is a Masters Project. For questions or issues, please contact the development team.

## 📄 License

Educational/Research Use Only

---

**Built with ❤️ using React, Vite, and Tailwind CSS**

