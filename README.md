# QAcart Courses App

A full-stack educational platform for software testing courses built with **NestJS** (backend) and **React + TypeScript** (frontend).

## 📖 Overview

QAcart Courses App is an educational application designed for software testing courses. It provides role-based access control, course management, user management, and interactive features like course likes and comprehensive search/filtering capabilities.

## 🎯 Main Functionalities

### 🔐 Authentication & Authorization
- **JWT-based authentication** with HTTP-only cookies
- **Role-based access control (RBAC)** with three user roles
- **Protected routes** and **conditional UI rendering**
- **Session persistence** across browser sessions

### 📚 Course Management
- **View courses** with pagination, search, and filtering
- **Like/Unlike courses** with real-time count updates
- **Create, edit, and delete courses** (role-based permissions)
- **Bulk operations** for course management
- **Advanced filtering** by level (Beginner, Intermediate, Advanced) and type (Manual, Automation)

### 👥 User Management (Admin Only)
- **View all users** with search and role filtering
- **Edit user roles** with comprehensive role management
- **Delete users** with admin self-protection
- **Visual distinction** for current user in tables

### 🎨 Modern UI/UX
- **Dark theme** with custom color palette (`#5D5FA3` accent)
- **Table-based interface** with dynamic headers
- **Kebab menus** with fixed positioning
- **Side panel forms** for editing and creation
- **Loading states** and **error handling**
- **Responsive design** with **Inter font** and **React Icons**

## 👨‍💼 User Roles & Permissions

### 🔵 USER Role
- ✅ View courses table with pagination
- ✅ Search courses by name
- ✅ Filter courses by level and type
- ✅ Like/unlike courses
- ❌ Cannot create, edit, or delete courses
- ❌ Cannot access user management

### 🟡 COURSES_ADMIN Role
- ✅ **All USER permissions** +
- ✅ Create new courses
- ✅ Edit existing courses
- ✅ Delete courses (single and bulk)
- ❌ Cannot access user management

### 🔴 ADMIN Role
- ✅ **All COURSES_ADMIN permissions** +
- ✅ View users table
- ✅ Search users by name/email
- ✅ Filter users by role
- ✅ Edit user roles
- ✅ Delete users (with self-protection)

## 🏗️ Architecture

### Backend (NestJS)
```
backend/
├── src/
│   ├── auth/           # Authentication & JWT strategies
│   ├── users/          # User management & RBAC
│   ├── courses/        # Course management & likes
│   ├── common/         # Shared DTOs & interfaces
│   └── database/       # Prisma database service
├── prisma/
│   ├── schema.prisma   # Database schema
│   └── migrations/     # Database migrations
└── package.json
```

### Frontend (React + TypeScript)
```
frontend/
├── src/
│   ├── components/     # Reusable UI components
│   ├── contexts/       # Auth context & state management
│   ├── hooks/          # Custom hooks (auth, permissions)
│   ├── pages/          # Main application pages
│   ├── services/       # API service layer
│   ├── types/          # TypeScript type definitions
│   └── utils/          # Utility functions
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v8 or higher)
- **Docker** and **Docker Compose** (for MySQL)
- **Git**

### 1. Clone the Repository

```bash
git clone <repository-url>
cd qacart-courses-app
```

### 2. Start Infrastructure Services

Start MySQL database using Docker Compose:

```bash
docker-compose up -d
```

This will start:
- **MySQL 8.0** on port `3306`
- **Database**: `qacart_courses`
- **Root user**: `root` / `rootpassword123`

### 3. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

#### Environment Variables (.env)

```bash
# Database
DATABASE_URL="mysql://root:rootpassword123@localhost:3306/qacart_courses"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-in-production"

# Server
PORT=3000
NODE_ENV=development
```

#### Initialize Database

```bash
# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# (Optional) Seed database with sample data
npm run prisma:db:seed
```

#### Start Backend Server

```bash
# Development mode with hot reload
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The backend will be available at: **http://localhost:3000**

API Documentation (Swagger): **http://localhost:3000/api**

### 4. Frontend Setup

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at: **http://localhost:3001**

## 📊 Database Schema

### Users Table
- `id` (Primary Key)
- `fullName` (VARCHAR)
- `email` (VARCHAR, Unique)
- `password` (VARCHAR, Hashed)
- `role` (ENUM: USER, COURSES_ADMIN, ADMIN)
- `createdAt`, `updatedAt` (Timestamps)

### Courses Table
- `id` (Primary Key)
- `name` (VARCHAR)
- `level` (ENUM: BEGINNER, INTERMEDIATE, ADVANCED)
- `type` (ENUM: MANUAL, AUTOMATION)
- `price` (DECIMAL)
- `description` (TEXT)
- `createdAt`, `updatedAt` (Timestamps)

### CourseLikes Table
- `id` (Primary Key)
- `userId` (Foreign Key → Users)
- `courseId` (Foreign Key → Courses)
- `createdAt` (Timestamp)

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Courses
- `GET /api/courses` - Get courses (with pagination, search, filters)
- `POST /api/courses` - Create course (COURSES_ADMIN+)
- `GET /api/courses/:id` - Get course by ID
- `PATCH /api/courses/:id` - Update course (COURSES_ADMIN+)
- `DELETE /api/courses/:id` - Delete course (COURSES_ADMIN+)
- `POST /api/courses/:id/like` - Toggle course like

### Users (Admin Only)
- `GET /api/users` - Get users (with pagination, search, filters)
- `GET /api/users/:id` - Get user by ID
- `PATCH /api/users/:id/role` - Update user role
- `DELETE /api/users/:id` - Delete user

### Seed Data
- `POST /api/seed/database` - Seed database with test data (requires password: `QAcart@2026!`)

## 🎲 Seed Data

The application includes comprehensive seed data for testing:

### 👥 Test Users
After seeding, you can login with these accounts:
- **user@example.com** (password: `SuperSecret#1`) - USER role
- **courses@example.com** (password: `SuperSecret#1`) - COURSES_ADMIN role  
- **admin@example.com** (password: `SuperSecret#1`) - ADMIN role

### 📚 Sample Courses
The seed creates **30 diverse courses** covering:
- **Manual Testing**: Beginner to Advanced (14 courses)
- **Test Automation**: Beginner to Advanced (15 courses)
- **Specialized Topics**: Agile Testing, DevOps Integration (1 course)

### ❤️ Course Likes
Sample likes are created to demonstrate the like functionality across different users.

### 🔄 Seeding Options

**Option 1: Command Line (during setup)**
```bash
npm run prisma:db:seed
```

**Option 2: API Endpoint (anytime)**
```bash
POST http://localhost:3000/api/seed/database
Content-Type: application/json

{
  "password": "QAcart@2026!"
}
```

## 🧪 Testing

### Manual Testing

1. **Register/Login** with different roles (or use seed accounts)
2. **Test role-based access** to different features
3. **Verify route protection** (e.g., USER accessing `/users`)
4. **Test CRUD operations** for courses and users
5. **Check pagination, search, and filtering**
6. **Verify authentication persistence** across browser sessions

### Backend Testing

```bash
cd backend
npm run test           # Unit tests
npm run test:e2e       # End-to-end tests
npm run test:cov       # Test coverage
```

### Frontend Testing

```bash
cd frontend
npm run test           # Jest tests
npm run build          # Production build test
```

## 🔧 Development Tools

### Backend
- **NestJS CLI**: `npm i -g @nestjs/cli`
- **Prisma Studio**: `npm run prisma:studio` (Database GUI)
- **Database Reset**: `npm run prisma:reset`

### Frontend
- **Vite Dev Tools**: Built-in HMR and TypeScript support
- **React DevTools**: Browser extension for debugging
- **TypeScript**: `npm run type-check`

## 📱 Key Features

### Dynamic Table Headers
- **Normal mode**: Title, search, filter, "Create New" button
- **Selection mode**: Show selected count, role-based actions (edit, delete, like)
- **Single selection**: All available actions
- **Multi-selection**: Only bulk delete

### Advanced Authentication
- **HTTP-only cookies** for security
- **JWT token validation** on every request
- **Automatic token refresh** and session management
- **Protected routes** with role checking

### User Experience
- **Optimistic updates** for instant feedback
- **Debounced search** to reduce API calls
- **Fixed-position menus** to prevent clipping
- **Loading skeletons** and **error boundaries**
- **No confirmation dialogs** for streamlined UX

## 🚨 Troubleshooting

### Common Issues

**Backend won't start:**
- Ensure Docker Compose is running: `docker-compose ps`
- Check database connection in `.env` file
- Verify MySQL is accessible: `docker-compose logs mysql`

**Frontend won't connect to backend:**
- Ensure backend is running on port 3000
- Check CORS configuration in `main.ts`
- Verify API base URL in `constants/index.ts`

**Database connection issues:**
- Reset database: `npm run prisma:reset`
- Check Docker container: `docker-compose restart mysql`
- Verify credentials in `.env` file

**Authentication not working:**
- Clear browser cookies and storage
- Check JWT secret in backend `.env`
- Verify cookie settings in auth controller

## 🤝 Contributing

1. Follow the existing code structure and patterns
2. Use TypeScript for all new code
3. Add proper error handling and loading states
4. Test manually before submitting changes
5. Keep components small and focused (<200 lines)
6. Use clear, descriptive naming conventions

## 📄 License

This project is for educational purposes as part of the QAcart courses curriculum.

## 📞 Support

For issues and questions, please refer to the QAcart courses documentation or contact the course instructors.

---

**Happy Testing! 🎉**
