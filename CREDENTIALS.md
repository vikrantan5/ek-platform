# 🔐 Ek Platform - Test Credentials

This document contains all the credentials needed to access the Ek Platform.

## 📧 Test User Accounts

### 👨‍💼 Admin Account
```
Email: admin@ekplatform.com
Password: Admin@123
Role: Admin
Access: Full platform management, approve advocates, view all users and cases
Dashboard: /admin/dashboard
```

### 👤 Client Account
```
Email: client@test.com
Password: Client@123
Role: Client
Access: Legal assistance, find advocates, manage cases
Dashboard: /client/dashboard
```

### ⚖️ Advocate Account
```
Email: advocate@test.com
Password: Advocate@123
Role: Advocate
Access: Manage clients, handle cases, view case requests
Dashboard: /advocate/dashboard
Status: Pre-approved
```

## 🔑 Environment Variables

### Required for Local Development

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

### For Production (Vercel/Deployment)

```env
# MongoDB Connection (Use MongoDB Atlas)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ek-platform?retryWrites=true&w=majority

# NextAuth Configuration
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=<generate-secure-32-char-random-string>

# App Configuration
NEXT_PUBLIC_APP_NAME=Ek Platform
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

## 🗄️ Database Seeding

To create test users in the database, use the seed endpoint:

```bash
curl -X POST http://localhost:3000/api/seed \
  -H "Content-Type: application/json" \
  -d '{"secret": "seed-ek-platform-2025"}'
```

**Seed Secret**: `seed-ek-platform-2025`

## 🌐 API Endpoints

### Authentication
- **POST** `/api/auth/register` - Register new user
- **POST** `/api/auth/signin` - Sign in (handled by NextAuth)
- **POST** `/api/auth/signout` - Sign out (handled by NextAuth)

### Database Management
- **POST** `/api/seed` - Seed test users (requires secret)

## 📱 Login URLs

### Home Page
```
http://localhost:3000/
```

### Sign In Pages (with role preselected)
```
Client Login: http://localhost:3000/auth/signin?role=client
Advocate Login: http://localhost:3000/auth/signin?role=advocate
Admin Login: http://localhost:3000/auth/signin?role=admin
```

### Sign Up
```
http://localhost:3000/auth/signup
```

### Dashboards (Protected Routes)
```
Client Dashboard: http://localhost:3000/client/dashboard
Advocate Dashboard: http://localhost:3000/advocate/dashboard
Admin Dashboard: http://localhost:3000/admin/dashboard
```

## 🔒 Security Notes

1. **Password Requirements**: Minimum 6 characters
2. **Password Hashing**: bcryptjs with 10 salt rounds
3. **Session**: JWT-based, 30 days expiry
4. **Advocate Approval**: New advocate registrations require admin approval
5. **Client Registration**: Auto-approved and verified

## 🎯 Role-Based Access

| Feature | Client | Advocate | Admin |
|---------|--------|----------|-------|
| AI Legal Assistant | ✅ | ❌ | ✅ |
| Find Advocates | ✅ | ❌ | ✅ |
| Manage Cases | ✅ | ✅ | ✅ |
| Case Requests | ❌ | ✅ | ✅ |
| User Management | ❌ | ❌ | ✅ |
| Approve Advocates | ❌ | ❌ | ✅ |
| Platform Analytics | ❌ | ❌ | ✅ |

## 📝 How to Test

### Test Client Flow
1. Go to http://localhost:3000
2. Click "Sign In"
3. Select "Client" role
4. Login with: `client@test.com` / `Client@123`
5. Access client dashboard

### Test Advocate Flow
1. Go to http://localhost:3000
2. Click "Advocate Login"
3. Login with: `advocate@test.com` / `Advocate@123`
4. Access advocate dashboard

### Test Admin Flow
1. Go to http://localhost:3000
2. Click "Admin Login"
3. Login with: `admin@ekplatform.com` / `Admin@123`
4. Access admin dashboard

### Test Registration Flow
1. Go to http://localhost:3000/auth/signup
2. Select role (Client or Advocate)
3. Fill in details
4. For Client: Immediately accessible after registration
5. For Advocate: Requires admin approval (login will show "pending approval" message)

## 🚀 Quick Start Checklist

- [ ] Install dependencies: `npm install`
- [ ] Setup MongoDB (local or Atlas)
- [ ] Copy `.env.example` to `.env.local`
- [ ] Update environment variables
- [ ] Start dev server: `npm run dev`
- [ ] Seed database with test users (use curl command above)
- [ ] Login with test credentials
- [ ] Test all three role dashboards

## 💡 Tips

1. Use different browser profiles or incognito windows to test multiple roles simultaneously
2. Clear cookies/session if switching between roles in the same browser
3. Check MongoDB to verify user creation and updates
4. Use browser DevTools to inspect API calls and responses
5. Check console logs for any authentication errors

---

**Last Updated**: 2025
**Platform Version**: 1.0.0 (Phase 1 & 2 Complete)
