# Audit Sense - Setup Guide

## Prerequisites
- Node.js (v18 or higher)
- npm or yarn

## Quick Start

### 1. Install Dependencies
```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Setup Environment
The `.env` file is already created in the server directory with default values.

### 3. Initialize Database
```bash
cd server
npm run seed
```

This will:
- Create SQLite database
- Setup all tables
- Create default admin user: **ADMIN001** / **kbsdkljjbsd234**

### 4. Start Development Servers

From the root directory:
```bash
npm run dev
```

This starts both:
- Backend API: http://localhost:3000
- Frontend: http://localhost:5173

Or start them separately:
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

## First Login

1. Open http://localhost:5173
2. Login with: **ADMIN001** / **kbsdkljjbsd234**
3. You'll be prompted to update credentials
4. Set new User ID, Username, and Password
5. You'll be redirected to the dashboard

## Language Support

The application supports three languages:
- **English** (default)
- **Arabic** (with RTL support)
- **French**

Use the language selector in the top navigation to switch languages.

## Database Migration to MySQL

### Step 1: Install MySQL Driver
```bash
cd server
npm install mysql2
```

### Step 2: Update Configuration
Edit `server/.env`:
```env
DB_DIALECT=mysql
DB_HOST=localhost
DB_PORT=3306
DB_NAME=audit_sense
DB_USER=your_username
DB_PASSWORD=your_password
```

Comment out SQLite config:
```env
# DB_DIALECT=sqlite
# DB_STORAGE=./database.sqlite
```

### Step 3: Update database.js
Edit `server/config/database.js` and uncomment MySQL configuration:
```javascript
const sequelize = new Sequelize({
  dialect: process.env.DB_DIALECT || 'mysql',
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  // Comment out storage line
  // storage: process.env.DB_STORAGE,
  logging: false
});
```

### Step 4: Create MySQL Database
```sql
CREATE DATABASE audit_sense CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Step 5: Run Seed
```bash
cd server
npm run seed
```

## Project Structure

```
audit-sense/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── i18n/         # Translations
│   │   ├── store/        # State management
│   │   ├── App.jsx       # Main app component
│   │   └── main.jsx      # Entry point
│   └── package.json
│
├── server/                # Node.js Backend
│   ├── config/           # Configuration
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── middleware/       # Auth middleware
│   ├── scripts/          # Database scripts
│   ├── server.js         # Entry point
│   └── package.json
│
└── package.json          # Root package
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/first-login` - Update first login credentials
- `GET /api/auth/me` - Get current user

### Organisations
- `GET /api/organisations` - List organisations
- `POST /api/organisations` - Create organisation (Admin only)
- `GET /api/organisations/:id/levels` - Get structure levels
- `POST /api/organisations/:id/levels` - Create structure level (Admin only)

### Exceptions
- `GET /api/exceptions/dashboard` - Get dashboard metrics
- `GET /api/exceptions` - List exceptions
- `POST /api/exceptions` - Create manual exception
- `PUT /api/exceptions/:id` - Update exception

## Features Implemented

### Core Features
✅ User authentication with JWT
✅ First-time login credential update
✅ Role-based access control (Admin/User)
✅ Multi-language support (EN/AR/FR)
✅ RTL support for Arabic
✅ Organisation management
✅ Organisation structure levels (L1-L10)
✅ Exception dashboard with metrics
✅ Manual exception creation
✅ SQLite database (MySQL ready)

### Security Features
✅ Password hashing with bcrypt
✅ JWT token authentication
✅ Rate limiting
✅ Helmet security headers
✅ CORS protection

## Next Steps

To complete the full specification, you can extend:

1. **User Management Module**
   - User creation/modification
   - Persona management
   - User authorization templates
   - Bulk authorization

2. **Exception Management**
   - Exception status master
   - Classification master
   - Risk level master
   - Notification configuration
   - File attachments
   - Communication threads

3. **Masters**
   - Public holidays
   - Working days calendar
   - Risk level mapping

4. **Reports & Analytics**
   - Exception reports
   - Audit trails
   - Export functionality

## Troubleshooting

### Port Already in Use
If port 3000 or 5173 is in use, update:
- Backend: `server/.env` → `PORT=3001`
- Frontend: `client/vite.config.js` → `port: 5174`

### Database Connection Error
- Check SQLite file permissions
- For MySQL: verify credentials and database exists

### Module Not Found
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

## Support

For issues or questions, refer to the functional specification document.
