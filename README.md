# Audit Sense - Admin + Exception Management Platform

> A comprehensive Audit & Exception Management system with multi-language support and role-based access control.

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 🌟 Overview

Audit Sense is a full-stack web application designed for managing audit processes and exception handling. Built with modern technologies, it provides a robust platform for organizations to track, manage, and resolve audit exceptions efficiently.

### Key Highlights
- 🔐 **Secure Authentication** - JWT-based authentication with role-based access control
- 🌍 **Multi-Language** - Support for English, Arabic (RTL), and French
- 📊 **Dashboard Analytics** - Real-time metrics and exception tracking
- 🏢 **Organisation Management** - 10-level hierarchical structure support
- 🔄 **Exception Lifecycle** - Complete workflow from creation to resolution
- 💾 **Flexible Database** - SQLite by default, easily migrate to MySQL

## 📁 Project Structure
```
audit-sense/
├── client/                 # React.js Frontend (Port 5173)
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── i18n/         # Multi-language translations
│   │   ├── store/        # Zustand state management
│   │   └── App.jsx       # Main application
│   └── package.json
│
├── server/                # Node.js Backend (Port 3000)
│   ├── config/           # Configuration files
│   ├── models/           # Database models (Sequelize)
│   ├── routes/           # API endpoints
│   ├── middleware/       # Authentication & security
│   └── server.js         # Express server
│
├── install.bat           # Windows installation script
├── start.bat             # Windows start script
└── Documentation files
```

## ✨ Features

### Implemented ✅
- ✅ User authentication with JWT
- ✅ First-time login credential update
- ✅ Role-based access control (Admin/User)
- ✅ Multi-language support (EN/AR/FR)
- ✅ RTL support for Arabic
- ✅ Organisation management
- ✅ Organisation structure levels (L1-L10)
- ✅ Exception dashboard with metrics
- ✅ Manual exception creation
- ✅ SQLite database (MySQL ready)
- ✅ Security middleware (Helmet, CORS, Rate Limiting)

### Coming Soon 🚧
- User management UI
- Exception workflow automation
- File attachments
- Email notifications
- Advanced reporting
- Audit trail logging

## 🚀 Quick Start

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Windows Installation (Recommended)
```cmd
install.bat
```

### Manual Installation
```bash
# Install all dependencies
npm install
cd server && npm install
cd ../client && npm install

# Setup database with seed data
cd server
npm run seed

# Start development servers
cd ..
npm run dev
```

### Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Health Check**: http://localhost:3000/health

### Default Login Credentials
```
User ID:  ADMIN001
Password: kbsdkljjbsd234
```
⚠️ **Important**: You'll be prompted to change these credentials on first login.

## 🌍 Language Support

The application supports three languages with seamless switching:

| Language | Code | Direction | Status |
|----------|------|-----------|--------|
| English  | en   | LTR       | ✅ Complete |
| Arabic   | ar   | RTL       | ✅ Complete |
| French   | fr   | LTR       | ✅ Complete |

Use the language selector in the navigation bar to switch languages.

## 🗄️ Database

### SQLite (Default)
The application uses SQLite by default for easy setup and development.

### Migrate to MySQL

1. **Install MySQL driver:**
```bash
cd server
npm install mysql2
```

2. **Update `server/.env`:**
```env
DB_DIALECT=mysql
DB_HOST=localhost
DB_PORT=3306
DB_NAME=audit_sense
DB_USER=your_username
DB_PASSWORD=your_password
```

3. **Create database:**
```sql
CREATE DATABASE audit_sense CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

4. **Run seed:**
```bash
npm run seed
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **React Router 6** - Client-side routing
- **Axios** - HTTP client
- **i18next** - Internationalization
- **Zustand** - State management
- **Vite** - Build tool & dev server

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Sequelize** - ORM for database
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing

### Database
- **SQLite** - Default (development)
- **MySQL** - Production ready

## 📚 Documentation

Comprehensive documentation is available:

| Document | Description |
|----------|-------------|
| [QUICK_START.md](QUICK_START.md) | Quick reference guide |
| [SETUP.md](SETUP.md) | Detailed setup instructions |
| [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) | Code organization & architecture |
| [ARCHITECTURE.md](ARCHITECTURE.md) | System design & diagrams |
| [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md) | Development best practices |
| [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) | Feature completion status |

## 🔐 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcrypt with 10 rounds
- **Rate Limiting** - 100 requests per 15 minutes
- **Helmet** - Security headers
- **CORS Protection** - Configured cross-origin policies
- **SQL Injection Prevention** - Sequelize ORM parameterized queries
- **XSS Protection** - Input sanitization

## 📊 API Endpoints

### Authentication
```
POST   /api/auth/login          - User login
POST   /api/auth/first-login    - Update credentials
GET    /api/auth/me             - Get current user
```

### Organisations
```
GET    /api/organisations       - List organisations
POST   /api/organisations       - Create organisation (Admin)
GET    /api/organisations/:id/levels  - Get structure levels
POST   /api/organisations/:id/levels  - Create level (Admin)
```

### Exceptions
```
GET    /api/exceptions/dashboard  - Dashboard metrics
GET    /api/exceptions            - List exceptions
POST   /api/exceptions            - Create exception
PUT    /api/exceptions/:id        - Update exception
```

## 🧪 Development

### Start Development Servers
```bash
npm run dev
```

### Start Individually
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

### Reset Database
```bash
cd server
npm run seed
```

## 📦 Building for Production

### Build Frontend
```bash
cd client
npm run build
```

### Start Production Server
```bash
cd server
NODE_ENV=production node server.js
```

## 🤝 Contributing

1. Read the [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md)
2. Follow the coding standards
3. Add translations for all languages
4. Test thoroughly before committing
5. Update documentation as needed

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

### Troubleshooting
- Check [QUICK_START.md](QUICK_START.md) for common issues
- Review error messages in console
- Ensure all dependencies are installed
- Verify database is seeded correctly

### Getting Help
1. Check the documentation files
2. Review the functional specification
3. Check the implementation status
4. Refer to the development guide

## 🎯 Roadmap

See [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) for detailed roadmap and feature status.

### Next Milestones
1. **Sprint 1**: User Management UI
2. **Sprint 2**: Organisation Management UI
3. **Sprint 3**: Exception Enhancement
4. **Sprint 4**: Notification System
5. **Sprint 5**: Masters & Configuration
6. **Sprint 6**: Reporting & Analytics

## 📞 Contact

For questions or support, refer to the project documentation or contact the development team.

---

**Built with ❤️ using React.js and Node.js**
