# Ek Platform - LegalTech Solution

A comprehensive legal technology platform built with Next.js, MongoDB, and NextAuth for connecting clients with legal advocates.

## 🚀 Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TailwindCSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: NextAuth.js with JWT
- **Password Hashing**: bcryptjs

## 📋 Features Implemented

### Phase 1: Architecture & Setup ✅
- ✅ Next.js 14 App Router structure
- ✅ TailwindCSS configuration
- ✅ MongoDB connection setup
- ✅ Environment variable structure
- ✅ Base UI components
- ✅ Folder structure

### Phase 2: Authentication + RBAC ✅
- ✅ NextAuth.js integration
- ✅ Three role-based logins (Client, Advocate, Admin)
- ✅ JWT-based sessions
- ✅ Protected routes with middleware
- ✅ Role-based access control (RBAC)
- ✅ User registration for clients and advocates
- ✅ Advocate approval system
- ✅ Admin, Client, and Advocate dashboards

## 🔐 Test Credentials

### Admin Login
- **Email**: admin@ekplatform.com
- **Password**: Admin@123
- **Access**: Admin dashboard with platform management

### Client Login
- **Email**: client@test.com
- **Password**: Client@123
- **Access**: Client portal with case management

### Advocate Login
- **Email**: advocate@test.com
- **Password**: Advocate@123
- **Access**: Advocate portal (pre-approved)

## 📁 Project Structure

```
ek-platform/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── auth/
│   │   │   ├── [...nextauth]/   # NextAuth configuration
│   │   │   └── register/        # Registration endpoint
│   │   └── seed/                # Database seeding
│   ├── admin/                    # Admin portal
│   │   └── dashboard/
│   ├── advocate/                 # Advocate portal
│   │   └── dashboard/
│   ├── client/                   # Client portal
│   │   └── dashboard/
│   ├── auth/                     # Authentication pages
│   │   ├── signin/
│   │   ├── signup/
│   │   └── error/
│   ├── unauthorized/             # Unauthorized access page
│   ├── layout.js                 # Root layout
│   ├── page.js                   # Home page
│   └── globals.css               # Global styles
├── components/                   # Reusable components
│   ├── ui.jsx                    # UI components
│   └── SessionWrapper.jsx        # Session provider
├── lib/                          # Utility functions
│   ├── dbConnect.js              # MongoDB connection
│   └── utils.js                  # Helper utilities
├── models/                       # Mongoose schemas
│   └── User.js                   # User model
├── middleware.js                 # Route protection & RBAC
├── .env.local                    # Environment variables
├── .env.example                  # Example environment file
├── package.json                  # Dependencies
├── tailwind.config.js            # Tailwind configuration
├── next.config.js                # Next.js configuration
└── README.md                     # This file
```

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
# or
yarn install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and update:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/ek-platform

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-key-change-this-in-production-min-32-chars

# App Configuration
NEXT_PUBLIC_APP_NAME=Ek Platform
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Start MongoDB

Ensure MongoDB is running locally or use MongoDB Atlas:

```bash
# Local MongoDB
mongod

# Or update MONGODB_URI in .env.local to use MongoDB Atlas
```

### 4. Seed Test Users

Before running the app, seed the database with test users:

```bash
# Start the development server
npm run dev

# Then in another terminal, seed the database:
curl -X POST http://localhost:3000/api/seed \
  -H "Content-Type: application/json" \
  -d '{"secret": "seed-ek-platform-2025"}'
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 Usage

### For Clients
1. Visit the home page
2. Click "Sign In" or "Get Started"
3. Login with client credentials or register a new account
4. Access the client dashboard
5. Features: AI Legal Assistant, Find Advocates, Case Management

### For Advocates
1. Visit the home page
2. Click "Join as Advocate" or select Advocate in Sign In
3. Register (requires admin approval) or login with test credentials
4. Access the advocate dashboard
5. Features: Case Requests, Client Management, Hearings

### For Admin
1. Visit the home page
2. Click "Admin Login"
3. Login with admin credentials
4. Access the admin dashboard
5. Features: User Management, Advocate Approvals, Platform Analytics

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Sessions**: Secure token-based authentication
- **Role-Based Access**: Middleware protection for routes
- **Protected API Routes**: Server-side authentication checks
- **Advocate Approval**: Admin verification required

## 🌐 Routes

### Public Routes
- `/` - Home page
- `/auth/signin` - Sign in page
- `/auth/signup` - Sign up page
- `/auth/error` - Authentication error page

### Protected Routes
- `/client/dashboard` - Client dashboard (Client role only)
- `/advocate/dashboard` - Advocate dashboard (Advocate role only)
- `/admin/dashboard` - Admin dashboard (Admin role only)
- `/unauthorized` - Unauthorized access page

### API Routes
- `POST /api/auth/register` - User registration
- `POST /api/seed` - Seed test users
- `/api/auth/[...nextauth]` - NextAuth endpoints

## 🚀 Deployment

### Vercel Deployment

1. Push to GitHub
2. Import repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables for Production

```env
MONGODB_URI=your-mongodb-atlas-uri
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=generate-a-secure-random-string-min-32-chars
NEXT_PUBLIC_APP_NAME=Ek Platform
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

## 📝 Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (client | advocate | admin),
  location: String,
  verified: Boolean,
  approved: Boolean,
  // Advocate specific
  specialization: [String],
  experience: Number,
  rating: Number,
  // Profile
  phone: String,
  avatar: String,
  bio: String,
  timestamps: true
}
```

## 🔄 Next Phases (Upcoming)

- **Phase 3**: AI Legal Chatbot (Groq API integration)
- **Phase 4**: Advocate Module (Profile, Cases, Documents)
- **Phase 5**: Client Module (Full case management)
- **Phase 6**: Lawyer-Client Matching Engine
- **Phase 7**: Case Management System
- **Phase 8**: Document Handling (Cloudinary)
- **Phase 9**: Admin Panel (Complete management)
- **Phase 10**: Deployment & Testing

## 📄 License

Copyright © 2025 Ek Platform. All rights reserved.

## 🤝 Support

For any issues or questions, please contact support.

---

**Built with ❤️ using Next.js, MongoDB, and NextAuth**
