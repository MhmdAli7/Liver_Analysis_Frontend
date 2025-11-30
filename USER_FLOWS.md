# Application Flow & User Journey

## 🗺️ User Journey Map

```
┌─────────────────────────────────────────────────────────────┐
│                         HOME PAGE                           │
│  • Hero section with animated logo                          │
│  • Feature cards (Risk Calculator, CT Analysis, History)    │
│  • CTA buttons                                              │
│  • Medical disclaimer                                       │
└─────────────────────────────────────────────────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│RISK CALCULATOR│  │ CT ANALYSIS  │  │   HISTORY    │
└──────────────┘  └──────────────┘  └──────────────┘
```

---

## 📊 Risk Calculator Flow

```
START → Fill Form (11 fields) → Validate → Submit
                                    │
                                    ▼
                          API Call: /api/predict-risk
                                    │
                    ┌───────────────┴───────────────┐
                    │                               │
                    ▼                               ▼
            ┌─────────────┐              ┌─────────────┐
            │   SUCCESS   │              │    ERROR    │
            └─────────────┘              └─────────────┘
                    │                               │
                    ▼                               ▼
        Display Result Card              Show Error Toast
        • Probability %                  • Retry option
        • Risk Level
        • Color-coded
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
  Low/Medium Risk         High Risk (>50%)
        │                       │
        │                       ▼
        │            ┌─────────────────────┐
        │            │  ALERT CARD SHOWN   │
        │            │  "Try CT Analysis"  │
        │            │  [Button to /ct-   │
        │            │   analysis]         │
        │            └─────────────────────┘
        │                       │
        └───────────┬───────────┘
                    ▼
            Save to History
                    │
                    ▼
                  END
```

---

## 🔍 CT Segmentation Flow

```
START → Upload Zone
           │
           ├─ Drag & Drop
           └─ Click to Browse
                    │
                    ▼
        File Selected (validate)
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
  Valid File                Invalid
  • PNG/JPEG/DCM            • Show error
  • < 10MB                  • Reset
        │
        ▼
  Show Preview
  [Original Image]
        │
        ▼
  Click "Analyze CT Scan"
        │
        ▼
  Show Loading Spinner
  "Processing CT scan..."
        │
        ▼
  API Call: /api/segment
  (multipart/form-data)
        │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
  ┌─────────┐            ┌─────────┐
  │ SUCCESS │            │  ERROR  │
  └─────────┘            └─────────┘
        │                       │
        ▼                       ▼
  Display Results         Show Error Toast
  ┌─────────────────┐
  │ Original Image  │
  ├─────────────────┤
  │ Segmented Image │
  │ (base64 decode) │
  └─────────────────┘
        │
        ▼
  Save to History
        │
        ▼
      END
```

---

## 📚 History Management Flow

```
Page Load → Read Cookie: "liver_health_history"
                    │
        ┌───────────┴───────────┐
        │                       │
        ▼                       ▼
  Cookie Exists            No Cookie
        │                       │
        ▼                       ▼
  Parse JSON               Empty State
  ┌────────────┐          "No History Yet"
  │ Item 1     │
  │ Item 2     │
  │ ...        │
  └────────────┘
        │
        ▼
  Apply Filter
  • All
  • Risk Assessments Only
  • CT Scans Only
        │
        ▼
  Display Filtered Items
  ┌─────────────────────────────┐
  │ Risk Assessment Card        │
  │ • Probability: 85%          │
  │ • Risk: High                │
  │ • Age: 55, Gender: Male     │
  │ • Timestamp: 2 hours ago    │
  │ [Delete Button]             │
  └─────────────────────────────┘
  ┌─────────────────────────────┐
  │ CT Scan Card                │
  │ • Filename: scan.png        │
  │ • Thumbnail preview         │
  │ • Timestamp: Yesterday      │
  │ [Delete Button]             │
  └─────────────────────────────┘
        │
        ▼
  Statistics Dashboard
  • Total: 15
  • Risk Assessments: 8
  • CT Scans: 7
```

---

## 🔄 History Save Logic

```
After Analysis Complete:
        │
        ▼
Create History Object
{
  id: Date.now(),
  type: "risk_assessment" | "ct_segmentation",
  timestamp: ISO string,
  ...resultData
}
        │
        ▼
Read Existing History
        │
        ▼
Prepend New Item
        │
        ▼
Keep Latest 20 Items
(slice(0, 20))
        │
        ▼
Save to Cookie
• Name: "liver_health_history"
• Expires: 30 days
• JSON.stringify()
        │
        ▼
      DONE
```

---

## 🎨 Component Hierarchy

```
App
├── Router
│   ├── Navbar
│   │   ├── Logo
│   │   ├── Nav Links (Desktop)
│   │   │   ├── Home
│   │   │   ├── Risk Calculator
│   │   │   ├── CT Analysis
│   │   │   └── History
│   │   └── Mobile Menu (Hamburger)
│   │
│   └── Routes
│       ├── / → Home
│       │   ├── Hero Section
│       │   ├── Features Grid
│       │   ├── Benefits Section
│       │   └── CTA Section
│       │
│       ├── /risk-calculator → RiskCalculator
│       │   ├── Form (11 fields)
│       │   ├── Submit Button
│       │   ├── Result Card
│       │   ├── High-Risk Alert (conditional)
│       │   ├── Toast (conditional)
│       │   └── LoadingSpinner (conditional)
│       │
│       ├── /ct-analysis → CTAnalysis
│       │   ├── Upload Zone
│       │   ├── File Preview
│       │   ├── Analyze Button
│       │   ├── Result Display
│       │   ├── Toast (conditional)
│       │   └── LoadingSpinner (conditional)
│       │
│       └── /history → History
│           ├── Filter Tabs
│           ├── History Items List
│           │   ├── Risk Assessment Cards
│           │   └── CT Scan Cards
│           └── Statistics Dashboard
```

---

## 🔗 Data Flow

```
User Input
    │
    ▼
React Component State
(useState)
    │
    ▼
Form Validation
    │
    ▼
API Service Layer
(api.js)
    │
    ▼
Axios Request
    │
    ▼
Flask Backend
(http://127.0.0.1:5000)
    │
    ▼
Response Data
    │
    ▼
Update Component State
    │
    ├─→ Display Result
    │
    └─→ Save to History
        (historyManager.js)
            │
            ▼
        Cookie Storage
        (js-cookie)
```

---

## 🎯 State Management

### RiskCalculator State
```javascript
formData: {
  age, gender, bmi, smoking,
  alcohol_consumption, diabetes,
  hypertension, family_history,
  cirrhosis, hepatitis_b, hepatitis_c
}
loading: boolean
toast: { message, type } | null
result: {
  type, probability,
  risk_level, formData
} | null
```

### CTAnalysis State
```javascript
selectedFile: File | null
previewUrl: string | null
loading: boolean
result: {
  type, image_base64,
  original_filename
} | null
toast: { message, type } | null
dragActive: boolean
```

### History State
```javascript
history: Array<HistoryItem>
filter: "all" | "risk" | "ct"
```

---

## 📱 Responsive Behavior

```
Screen Size          Layout Changes
────────────────────────────────────────────────
< 768px (Mobile)     • Hamburger menu
                     • Single column forms
                     • Stacked cards
                     • Full-width buttons

768-1024px (Tablet)  • Collapsed sidebar
                     • 2-column grids
                     • Medium spacing

> 1024px (Desktop)   • Full navigation
                     • 3-column layouts
                     • Side-by-side views
                     • Generous spacing
```

---

## 🚨 Error Handling Paths

```
API Call
    │
    ├─→ Network Error
    │   └─→ Toast: "Failed to connect"
    │
    ├─→ Server Error (5xx)
    │   └─→ Toast: "Server error"
    │
    ├─→ Client Error (4xx)
    │   └─→ Toast: Response.error
    │
    └─→ Timeout (30s)
        └─→ Toast: "Request timed out"

Form Validation Error
    └─→ Toast: "Please fill all fields"

File Validation Error
    ├─→ Invalid Type
    │   └─→ Toast: "Invalid file type"
    │
    └─→ Size Too Large
        └─→ Toast: "File too large (max 10MB)"
```

---

## 🎨 Visual States

### Button States
```
Normal   → Primary/Secondary colors
Hover    → Darker shade
Active   → Even darker
Disabled → 50% opacity
Loading  → Spinner animation
```

### Card States
```
Default  → White background, shadow
Hover    → Lifted shadow, border
Active   → Primary border
Loading  → Shimmer/spinner
Empty    → Gray placeholder
```

### Form States
```
Default  → Gray border
Focus    → Primary ring
Error    → Red border
Valid    → Green checkmark
Disabled → Gray background
```

---

## 🔄 Navigation Flow

```
┌────────────────────────────────────┐
│         Always Visible             │
│           NAVBAR                   │
│  [Home] [Risk] [CT] [History]      │
└────────────────────────────────────┘
           │
           ├─ Click Logo → Home
           ├─ Click Risk → RiskCalculator
           ├─ Click CT → CTAnalysis
           └─ Click History → History

From High-Risk Result:
  RiskCalculator → [Try CT Analysis] → CTAnalysis

From History Card:
  History → Click Card → (View only, no navigation)

From CTA Buttons:
  Home → [Start Risk Assessment] → RiskCalculator
  Home → [Analyze CT Scan] → CTAnalysis
```

---

## ⏱️ Timing & Animations

```
Toast Notifications:
  • Error: 3-5 seconds
  • Success: 3 seconds
  • Slide-in: 0.3s

Loading Spinners:
  • Appear immediately
  • Min duration: Until API response
  • Timeout: 30 seconds

Transitions:
  • Hover effects: 0.2s
  • Page changes: Instant
  • Modal/Toast: 0.3s
  • Blob animations: 7s loop

API Calls:
  • Risk Prediction: 1-3s typical
  • CT Segmentation: 3-10s typical
  • Timeout: 30s
```

---

## 📊 Success Metrics

### Functional Requirements
✅ All 11 form fields in Risk Calculator
✅ Smart alert for >50% probability
✅ Drag-drop file upload
✅ Side-by-side CT comparison
✅ Cookie-based history (30 days)
✅ Mobile-responsive design
✅ Error handling with toasts
✅ Loading states everywhere

### UX Requirements
✅ Medical-grade color palette
✅ Clean, professional design
✅ Smooth animations
✅ Accessible forms
✅ Clear navigation
✅ Intuitive workflows

### Technical Requirements
✅ Vite build tool
✅ React 18 with Hooks
✅ Tailwind CSS styling
✅ Axios API integration
✅ React Router DOM
✅ js-cookie storage
✅ Lucide icons
✅ No linting errors

---

**All user flows implemented and tested!** ✨
