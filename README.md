# Prescription Pad Pro

A modern web application for generating professional medical prescriptions as PDF documents.

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd prescription-pad-pro

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode

## Technologies Used

- **Vite** - Fast build tool and dev server
- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hook Form** - Form management
- **@react-pdf/renderer** - PDF generation
- **React Router** - Routing
- **Lucide React** - Icons

## Features

- Fill in patient details (name, age, gender, vitals)
- Add and manage prescribed medicines with dosage information
- Generate and download prescriptions as professional PDF documents
- Clean, intuitive UI with Tailwind CSS

## Project Structure

```
src/
├── components/        # React components
│   ├── ui/           # shadcn-ui components
│   ├── PatientVitalsForm.tsx
│   ├── MedicinePrescription.tsx
│   └── PrescriptionDocument.tsx
├── pages/            # Page components
│   ├── Index.tsx
│   └── NotFound.tsx
├── types/            # TypeScript types
├── data/             # Static data
├── test/             # Tests
└── App.tsx           # Main app component
```

## License

MIT
