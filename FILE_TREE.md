# Audit Sense - Complete File Tree

```
audit-sense/
│
├── 📄 README.md                          # Project overview & quick start
├── 📄 QUICK_START.md                     # Quick reference guide
├── 📄 SETUP.md                           # Detailed setup instructions
├── 📄 PROJECT_STRUCTURE.md               # Architecture & code organization
├── 📄 ARCHITECTURE.md                    # System design diagrams
├── 📄 DEVELOPMENT_GUIDE.md               # Development best practices
├── 📄 IMPLEMENTATION_STATUS.md           # Feature completion tracking
├── 📄 CHANGELOG.md                       # Version history
├── 📄 FILE_TREE.md                       # This file
├── 📄 .gitignore                         # Git ignore rules
├── 📄 package.json                       # Root package with scripts
├── 🪟 install.bat                        # Windows installation script
├── 🪟 start.bat                          # Windows start script
│
├── 📁 client/                            # React.js Frontend Application
│   ├── 📄 package.json                   # Frontend dependencies
│   ├── 📄 vite.config.js                 # Vite configuration
│   ├── 📄 index.html                     # HTML template
│   │
│   └── 📁 src/                           # Source code
│       ├── 📄 main.jsx                   # Application entry point
│       ├── 📄 App.jsx                    # Main app component with routing
│       ├── 📄 App.css                    # Global styles
│       │
│       ├── 📁 components/                # React Components
│       │   ├── 📄 Login.jsx              # Login page
│       │   ├── 📄 Login.css              # Login styles
│       │   ├── 📄 FirstLogin.jsx         # First-time credential update
│       │   ├── 📄 FirstLogin.css         # First login styles
│       │   ├── 📄 Dashboard.jsx          # Main dashboard
│       │   ├── 📄 Dashboard.css          # Dashboard styles
│       │   ├── 📄 Layout.jsx             # App layout with navigation
│       │   ├── 📄 Layout.css             # Layout styles
│       │   ├── 📄 LanguageSelector.jsx   # Language switcher
│       │   └── 📄 LanguageSelector.css   # Language selector styles
│       │
│       ├── 📁 store/                     # State Management (Zustand)
│       │   └── 📄 authStore.js           # Authentication state
│       │
│       └── 📁 i18n/                      # Internationalization
│           ├── 📄 config.js              # i18next configuration
│           └── 📁 locales/               # Translation files
│               ├── 📄 en.json            # English translations
│               ├── 📄 ar.json            # Arabic translations
│               └── 📄 fr.json            # French translations
│
└── 📁 server/                            # Node.js Backend Application
    ├── 📄 package.json                   # Backend dependencies
    ├── 📄 server.js                      # Express server entry point
    ├── 📄 .env                           # Environment variables (local)
    ├── 📄 .env.example                   # Environment template
    ├── 📄 database.sqlite                # SQLite database (generated)
    │
    ├── 📁 config/                        # Configuration Files
    │   └── 📄 database.js                # Sequelize database config
    │
    ├── 📁 models/                        # Database Models (Sequelize)
    │   ├── 📄 index.js                   # Model associations & exports
    │   ├── 📄 User.js                    # User model
    │   ├── 📄 Organisation.js            # Organisation model
    │   ├── 📄 OrgStructureLevel.js       # Org hierarchy levels
    │   ├── 📄 Exception.js               # Exception model
    │   └── 📄 Persona.js                 # User persona/role model
    │
    ├── 📁 routes/                        # API Routes
    │   ├── 📄 auth.js                    # Authentication endpoints
    │   ├── 📄 organisations.js           # Organisation CRUD
    │   └── 📄 exceptions.js              # Exception management
    │
    ├── 📁 middleware/                    # Express Middleware
    │   └── 📄 auth.js                    # JWT authentication middleware
    │
    └── 📁 scripts/                       # Utility Scripts
        └── 📄 seed.js                    # Database seeding script
```

## 📊 File Statistics

### Total Files by Type
```
JavaScript/JSX:  25 files
CSS:             6 files
JSON:            6 files
Markdown:        9 files
Config:          4 files
Batch Scripts:   2 files
HTML:            1 file
─────────────────────────
Total:          53 files
```

### Lines of Code (Approximate)
```
Backend (JavaScript):    ~1,500 lines
Frontend (JSX):          ~1,200 lines
Styles (CSS):            ~400 lines
Documentation (MD):      ~2,500 lines
Configuration:           ~200 lines
─────────────────────────────────────
Total:                   ~5,800 lines
```

## 🗂️ Directory Purpose

### Root Level
- **Documentation files** - Comprehensive guides and references
- **Configuration files** - Project setup and dependencies
- **Scripts** - Installation and startup automation

### `/client` - Frontend
- **React application** built with Vite
- **Component-based architecture** with CSS modules
- **State management** using Zustand
- **Internationalization** with i18next
- **Routing** with React Router

### `/server` - Backend
- **Express.js API** server
- **Sequelize ORM** for database operations
- **JWT authentication** middleware
- **RESTful routes** for all resources
- **Database models** with relationships

## 📝 Key Files Explained

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` (root) | Monorepo scripts and dev dependencies |
| `client/package.json` | Frontend dependencies |
| `server/package.json` | Backend dependencies |
| `client/vite.config.js` | Vite build configuration |
| `server/.env` | Environment variables (not in git) |
| `server/.env.example` | Environment template |
| `.gitignore` | Git ignore rules |

### Entry Points

| File | Purpose |
|------|---------|
| `client/src/main.jsx` | React application entry |
| `client/src/App.jsx` | Main app with routing |
| `server/server.js` | Express server entry |

### Core Backend Files

| File | Purpose |
|------|---------|
| `server/config/database.js` | Database connection |
| `server/models/index.js` | Model associations |
| `server/middleware/auth.js` | JWT verification |
| `server/scripts/seed.js` | Initial data setup |

### Core Frontend Files

| File | Purpose |
|------|---------|
| `client/src/store/authStore.js` | Authentication state |
| `client/src/i18n/config.js` | Language configuration |
| `client/src/components/Layout.jsx` | Main layout wrapper |

## 🎯 File Navigation Guide

### For New Developers

**Start Here:**
1. `README.md` - Project overview
2. `QUICK_START.md` - Get running quickly
3. `PROJECT_STRUCTURE.md` - Understand architecture

**Then Explore:**
4. `client/src/App.jsx` - See routing structure
5. `server/server.js` - See API structure
6. `server/models/` - Understand data models

### For Feature Development

**Backend:**
1. Create model in `server/models/`
2. Add routes in `server/routes/`
3. Update `server/models/index.js` for associations
4. Test with `server/scripts/seed.js`

**Frontend:**
1. Create component in `client/src/components/`
2. Add route in `client/src/App.jsx`
3. Add translations in `client/src/i18n/locales/`
4. Create styles in component CSS file

### For Configuration

**Database:**
- SQLite: `server/.env` → `DB_STORAGE`
- MySQL: `server/.env` → `DB_HOST`, `DB_NAME`, etc.
- Schema: `server/models/*.js`

**Languages:**
- Add translations: `client/src/i18n/locales/*.json`
- Configure: `client/src/i18n/config.js`

**Security:**
- JWT secret: `server/.env` → `JWT_SECRET`
- CORS: `server/server.js`
- Rate limits: `server/server.js`

## 🔍 Finding Specific Code

### Authentication
```
Login UI:        client/src/components/Login.jsx
Auth State:      client/src/store/authStore.js
Auth API:        server/routes/auth.js
Auth Middleware: server/middleware/auth.js
User Model:      server/models/User.js
```

### Organisation Management
```
Org Model:       server/models/Organisation.js
Levels Model:    server/models/OrgStructureLevel.js
Org API:         server/routes/organisations.js
```

### Exception Management
```
Exception Model: server/models/Exception.js
Exception API:   server/routes/exceptions.js
Dashboard UI:    client/src/components/Dashboard.jsx
```

### Multi-Language
```
Config:          client/src/i18n/config.js
English:         client/src/i18n/locales/en.json
Arabic:          client/src/i18n/locales/ar.json
French:          client/src/i18n/locales/fr.json
Selector:        client/src/components/LanguageSelector.jsx
```

## 📦 Generated Files (Not in Git)

These files are generated during installation/runtime:

```
node_modules/                    # Dependencies (root)
client/node_modules/             # Frontend dependencies
server/node_modules/             # Backend dependencies
client/dist/                     # Production build
server/database.sqlite           # SQLite database
server/uploads/                  # Uploaded files
package-lock.json                # Lock files
*.log                           # Log files
```

## 🔄 File Dependencies

### Frontend Dependencies
```
main.jsx
  └── App.jsx
      ├── i18n/config.js
      │   └── locales/*.json
      ├── store/authStore.js
      └── components/
          ├── Login.jsx
          ├── FirstLogin.jsx
          ├── Layout.jsx
          │   ├── LanguageSelector.jsx
          │   └── Dashboard.jsx
          └── *.css files
```

### Backend Dependencies
```
server.js
  ├── config/database.js
  ├── models/index.js
  │   ├── User.js
  │   ├── Organisation.js
  │   ├── OrgStructureLevel.js
  │   ├── Exception.js
  │   └── Persona.js
  ├── middleware/auth.js
  └── routes/
      ├── auth.js
      ├── organisations.js
      └── exceptions.js
```

## 🎨 CSS Architecture

```
Global Styles:
  └── client/src/App.css

Component Styles:
  ├── Login.css
  ├── FirstLogin.css
  ├── Dashboard.css
  ├── Layout.css
  └── LanguageSelector.css
```

## 📚 Documentation Structure

```
User Documentation:
  ├── README.md              # Overview
  ├── QUICK_START.md         # Quick guide
  └── SETUP.md               # Detailed setup

Developer Documentation:
  ├── PROJECT_STRUCTURE.md   # Code organization
  ├── ARCHITECTURE.md        # System design
  ├── DEVELOPMENT_GUIDE.md   # Best practices
  └── FILE_TREE.md          # This file

Project Management:
  ├── IMPLEMENTATION_STATUS.md  # Feature tracking
  └── CHANGELOG.md             # Version history
```

## 🔧 Maintenance Files

### Regular Updates Needed
- `package.json` files - Dependencies
- `.env` - Environment variables
- `seed.js` - Initial data
- Translation files - New text

### Version Control
- All source files tracked in Git
- Generated files ignored
- Environment files templated

## 📊 File Size Overview

```
Largest Files:
  1. Documentation files     ~500-2000 lines each
  2. server.js              ~100 lines
  3. Component files        ~50-150 lines each
  4. Model files            ~50-100 lines each
  5. Translation files      ~80-100 lines each

Smallest Files:
  1. CSS files              ~30-80 lines each
  2. Config files           ~20-40 lines each
  3. Middleware files       ~30-50 lines each
```

---

**Last Updated**: 2024-02-05  
**Total Project Size**: ~5,800 lines of code + documentation  
**File Count**: 53 files
