# QAcart Courses App - Frontend

A modern React application built with TypeScript, Vite, and Tailwind CSS.

## 🚀 Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing (coming soon)
- **React Query** - Server state management (coming soon)
- **React Hook Form** - Form handling (coming soon)

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── ui/           # Basic UI elements (buttons, inputs)
│   ├── layout/       # Layout components (header, sidebar)
│   └── forms/        # Form components
├── pages/            # Page components (routes)
├── hooks/            # Custom React hooks
├── services/         # API service functions
├── types/            # TypeScript type definitions
├── utils/            # Utility functions
├── contexts/         # React contexts
└── constants/        # App constants and configs
```

## 🛠️ Development

### Prerequisites
- Node.js 18+ 
- Backend API running on http://localhost:3000

### Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open http://localhost:3001 in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Design System

- **Primary Color**: #5D5FA3
- **Theme**: Dark mode by default
- **Layout**: Table-based interfaces with professional styling
- **Components**: Reusable, accessible components

## 🔗 Backend Integration

The frontend connects to the NestJS backend API:
- **Authentication**: JWT cookies
- **API Base URL**: http://localhost:3000/api
- **CORS**: Configured for localhost:3001

## 📋 Features (Coming Soon)

- [x] Project setup with Vite + React + TypeScript + Tailwind
- [ ] Authentication (login/register)
- [ ] Protected routes
- [ ] Courses management table
- [ ] Users management table (admin only)
- [ ] Role-based access control
- [ ] Search and filtering
- [ ] Responsive design