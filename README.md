# Prescription Pad Pro

A web-based prescription generator for doctors and clinics. Quickly create patient prescriptions with medicine details and download them as PDF files.

## What is This?

Prescription Pad Pro helps healthcare professionals:
- Record patient information in one place
- Select medicines from a preloaded database
- Specify dosage and instructions
- Generate professional PDF prescriptions instantly
- No paperwork, no printing required

## Who Should Use This?

- Private doctors and clinics
- Hospital pharmacies
- Telemedicine practitioners
- Healthcare professionals who want faster prescription management

## Installation and Setup

### Requirements

You need Node.js and npm installed on your computer. Download them from nodejs.org.

### Steps to Run Locally

1. Download or clone this project:
```
git clone <project-url>
cd prescription-pad-pro
```

2. Install required packages:
```
npm install
```

3. Start the application:
```
npm run dev
```

4. Open your browser and go to: http://localhost:5173

### Steps to Build for Production

When you're ready to deploy:

```
npm run build
```

This creates an optimized version in a "dist" folder that you can upload to a web server.

## How to Use

1. Enter patient information (name, age, gender, date, blood pressure, weight, complaint)
2. Click "Add Medicine" to add prescribed medicines
3. Search for medicines from the database or type custom names
4. Select frequency (1-0-1, 0-1-0, etc.)
5. Choose when to take medicine: Before meals or After meals
6. Specify duration (5 days, 10 days, etc.)
7. Click "Download PDF" to get your prescription
8. Print or send the PDF to the patient

## Available Commands

- `npm run dev` - Start the app for development
- `npm run build` - Create a production version
- `npm run preview` - Preview the built version
- `npm run lint` - Check for code errors

## Features

- Search for medicines with brand and generic names
- Save multiple prescriptions in one session
- Download as professional PDF
- Works entirely in your browser (no data sent anywhere)
- No login required
- Free to use

## Limitations

- Data is not saved when you close the browser
- Works best on desktop and tablet
- Requires modern web browser

## Folder Structure

```
src/
├── components/
│   ├── PatientVitalsForm.tsx      - Patient information form
│   ├── MedicinePrescription.tsx   - Medicine selection and input
│   └── PrescriptionDocument.tsx   - PDF generation
├── pages/
│   ├── Index.tsx                  - Main page
│   └── NotFound.tsx               - 404 page
├── types/
│   └── prescription.ts            - Data definitions
├── data/
│   └── medicines.ts               - Preloaded medicine database
└── App.tsx                        - Main application
```


