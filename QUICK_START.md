# Audit Sense - Quick Start Guide

## 🚀 Installation (Windows)

### Option 1: Automated Installation
```cmd
install.bat
```

### Option 2: Manual Installation
```cmd
npm install
cd server && npm install
cd ../client && npm install
cd ../server && npm run seed
```

## ▶️ Running the Application

### Start Both Servers
```cmd
start.bat
```
Or:
```cmd
npm run dev
```

### Start Individually
```cmd
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

## 🌐 Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Health Check**: http://localhost:3000/health

## 🔐 Default Login

```
User ID:  ADMIN001
Password: kbsdkljjbsd234
```

**Important**: You'll be prompted to change these on first login!

## 🌍 Language Support

Click the language selector in the top-right corner:
- **English** (Default)
- **العربية** (Arabic - with RTL)
- **Français** (French)

## 📁 Key Files to Know

### Configuration
- `server/.env` - Backend configuration
- `client/vite.config.js` - Frontend configuration

### Database
- `server/database.sqlite` - SQLite database file
- `server/models/` - Database models
- `server/scripts/seed.js` - Initial data setup

### Frontend
- `client/src/App.jsx` - Main app & routing
- `client/src/components/` - UI components
- `client/src/i18n/locales/` - Translations

### Backend
- `server/server.js` - Express server
- `server/routes/` - API endpoints
- `server/middleware/auth.js` - Authentication

## 🔧 Common Tasks

### Reset Database
```cmd
cd server
npm run seed
```

### Change Port
Edit `server/.env`:
```env
PORT=3001
```

Edit `client/vite.config.js`:
```javascript
server: { port: 5174 }
```

### Add New Translation
Edit files in `client/src/i18n/locales/`:
- `en.json` - English
- `ar.json` - Arabic
- `fr.json` - French

## 🗄️ Migrate to MySQL

1. Install MySQL driver:
```cmd
cd server
npm install mysql2
```

2. Update `server/.env`:
```env
DB_DIALECT=mysql
DB_HOST=localhost
DB_PORT=3306
DB_NAME=audit_sense
DB_USER=root
DB_PASSWORD=your_password
```

3. Create database:
```sql
CREATE DATABASE audit_sense;
```

4. Run seed:
```cmd
npm run seed
```

## 📊 API Testing

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"userId\":\"ADMIN001\",\"password\":\"kbsdkljjbsd234\"}"
```

### Get Dashboard (requires token)
```bash
curl http://localhost:3000/api/exceptions/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🐛 Troubleshooting

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution**: Change PORT in `server/.env`

### Module Not Found
```
Error: Cannot find module 'express'
```
**Solution**: 
```cmd
cd server
npm install
```

### Database Locked
```
Error: SQLITE_BUSY: database is locked
```
**Solution**: Close all connections and restart server

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution**: Backend must be running on port 3000

## 📝 Development Tips

### Hot Reload
Both frontend and backend support hot reload:
- Frontend: Vite automatically reloads
- Backend: Nodemon watches for changes

### Debug Mode
Add to `server/.env`:
```env
NODE_ENV=development
```

### View Database
Use SQLite browser:
- DB Browser for SQLite (free)
- Open `server/database.sqlite`

## 🎯 Next Steps

1. ✅ Login with default credentials
2. ✅ Update your credentials on first login
3. ✅ Explore the dashboard
4. ✅ Try switching languages
5. ✅ Check the API documentation
6. 📖 Read `PROJECT_STRUCTURE.md` for architecture
7. 📖 Read `SETUP.md` for detailed setup

## 📚 Documentation Files

- `README.md` - Project overview
- `SETUP.md` - Detailed setup instructions
- `PROJECT_STRUCTURE.md` - Architecture & code structure
- `QUICK_START.md` - This file
- `AuditSense_Functional_Specification.docx` - Full requirements

## 🆘 Need Help?

1. Check the error message carefully
2. Review the relevant documentation file
3. Check if all dependencies are installed
4. Verify database is seeded
5. Ensure both servers are running

## 🔑 Key Features Implemented

✅ User Authentication (JWT)
✅ First-time Login Flow
✅ Role-based Access (Admin/User)
✅ Multi-language (EN/AR/FR)
✅ RTL Support (Arabic)
✅ Organisation Management
✅ Structure Levels (L1-L10)
✅ Exception Dashboard
✅ Manual Exception Creation
✅ SQLite Database
✅ MySQL Migration Ready

## 🚧 Coming Soon

- User Management UI
- Exception Workflow
- File Uploads
- Email Notifications
- Advanced Reporting
- Audit Trail
- Export Features
