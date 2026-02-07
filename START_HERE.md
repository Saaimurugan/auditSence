# 🚀 Quick Start Guide - Audit Sense

## First Time Setup

### Option 1: Automated Setup (Recommended)
```bash
# Run the automated setup script
setup-and-start.bat
```

This will:
1. Check if database exists
2. Seed the database with initial data
3. Start both frontend and backend servers

### Option 2: Manual Setup

#### Step 1: Install Dependencies
```bash
npm run install-all
```

#### Step 2: Seed the Database
```bash
cd server
node scripts/seed.js
cd ..
```

#### Step 3: Start the Application
```bash
npm run dev
```

## Login Credentials

After seeding, use these credentials to login:

```
Organization Name: AuditSense
User ID: ADMIN001
Password: kbsdkljjbsd234
Authenticator Code: 123456 (any 6 digits)
```

## Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

## Testing the Login

### Test 1: Verify Server is Running
Open browser and go to: http://localhost:5000/health

Should see:
```json
{"status":"OK","timestamp":"2026-02-07T..."}
```

### Test 2: Run Login Tests
```bash
node server/test-login.js
```

This will test:
- Server health
- Organizations endpoint
- Login with correct credentials
- Login with wrong credentials
- Organization validation
- MFA code validation

### Test 3: Login via Browser
1. Go to http://localhost:5173
2. You should see the login page
3. Organization field should auto-populate with "AuditSense"
4. Enter User ID: ADMIN001
5. Enter Password: kbsdkljjbsd234
6. Enter Auth Code: 123456
7. Click "Sign in"
8. You should see the first-time login setup page

## Troubleshooting

### Server Won't Start
```bash
# Check if port 5000 is already in use
netstat -ano | findstr :5000

# If in use, kill the process or change port in server/.env
```

### Database Issues
```bash
# Reset the database
cd server
del database.sqlite
node scripts/seed.js
cd ..
```

### Login Not Working
See `TROUBLESHOOTING_LOGIN.md` for detailed troubleshooting steps.

### Clear Browser Cache
1. Open DevTools (F12)
2. Right-click refresh button
3. Select "Empty Cache and Hard Reload"

## Creating Additional Admin Users

```bash
# Create a temporary admin for a specific organization
node server/scripts/createTempAdmin.js 1
```

This generates credentials like:
```
User ID: ADMIN742
Password: A3F9E2D8B1C4
```

## Project Structure

```
audit-sense/
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── store/       # Zustand state management
│   │   └── i18n/        # Internationalization
│   └── package.json
├── server/              # Express backend
│   ├── models/          # Sequelize models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── scripts/         # Utility scripts
│   └── package.json
└── package.json         # Root package.json
```

## Available Scripts

### Root Level
- `npm run install-all` - Install all dependencies
- `npm run dev` - Start both frontend and backend
- `npm run server` - Start backend only
- `npm run client` - Start frontend only
- `npm run build` - Build frontend for production

### Server Level
```bash
cd server
npm run dev              # Start server with nodemon
node scripts/seed.js     # Seed database
node scripts/createTempAdmin.js <orgId>  # Create temp admin
node test-login.js       # Test login functionality
node test-db.js          # Test database connection
```

### Client Level
```bash
cd client
npm run dev              # Start development server
npm run build            # Build for production
npm run preview          # Preview production build
```

## Next Steps

1. ✅ Login with default credentials
2. ✅ Complete first-time profile setup
3. ✅ Explore the dashboard
4. Create organizations
5. Create users and personas
6. Start managing exceptions

## Documentation

- `LOGIN_IMPLEMENTATION.md` - Technical documentation for login system
- `LOGIN_QUICK_REFERENCE.md` - User guide for login
- `TROUBLESHOOTING_LOGIN.md` - Troubleshooting guide
- `IMPLEMENTATION_STATUS.md` - Overall project status
- `DEVELOPMENT_GUIDE.md` - Development guidelines

## Support

**Email**: info@auditsense.com  
**Phone**: +971 333 666 999  
**Hours**: 24/7 Support Available

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port 5000 in use | Change PORT in server/.env |
| Database locked | Close all connections and restart |
| CORS errors | Verify server is running on port 5000 |
| Login fails | Run seed script and use correct credentials |
| Organization not found | Verify "AuditSense" exists in database |
| MFA code invalid | Must be exactly 6 digits |

## Development Mode

The application runs in development mode with:
- Hot reload for frontend (Vite)
- Auto-restart for backend (nodemon)
- Detailed error messages
- CORS enabled for localhost

## Production Deployment

See `DEPLOYMENT.md` (coming soon) for production deployment instructions.

---

**Version**: 1.2.0  
**Last Updated**: February 7, 2026  
**Status**: Ready for Testing
