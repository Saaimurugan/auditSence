# Changelog

All notable changes to the Audit Sense project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-02-05

### 🎉 Initial Release

#### Added - Backend
- Express.js server with security middleware (Helmet, CORS, Rate Limiting)
- JWT-based authentication system
- User model with password hashing (bcrypt)
- Organisation model with multi-level structure support
- Organisation Structure Levels model (L1-L10)
- Exception model for audit exception management
- Persona model for user roles
- Sequelize ORM with SQLite (MySQL ready)
- RESTful API endpoints:
  - Authentication routes (login, first-login, me)
  - Organisation routes (CRUD operations)
  - Exception routes (dashboard, CRUD operations)
- Authentication middleware for protected routes
- Admin authorization middleware
- Database seed script with default admin user
- Environment configuration with .env support
- Health check endpoint

#### Added - Frontend
- React 18 application with Vite
- React Router 6 for client-side routing
- Zustand state management for authentication
- Axios HTTP client with interceptors
- i18next internationalization:
  - English (en) - Complete
  - Arabic (ar) - Complete with RTL support
  - French (fr) - Complete
- Components:
  - Login page with language selector
  - First login credential update page
  - Dashboard with exception metrics
  - Layout with navigation and user menu
  - Language selector component
- Protected routes with authentication check
- Admin routes with role-based access
- Responsive CSS styling
- RTL support for Arabic language
- Token persistence in localStorage

#### Added - Infrastructure
- Monorepo structure (client + server)
- Windows installation script (install.bat)
- Windows start script (start.bat)
- Git ignore configuration
- Environment templates (.env.example)
- Package.json scripts for development

#### Added - Documentation
- README.md - Project overview with badges
- QUICK_START.md - Quick reference guide
- SETUP.md - Detailed setup instructions
- PROJECT_STRUCTURE.md - Code organization
- ARCHITECTURE.md - System design with diagrams
- DEVELOPMENT_GUIDE.md - Development best practices
- IMPLEMENTATION_STATUS.md - Feature completion tracking
- CHANGELOG.md - This file

#### Security
- Password hashing with bcrypt (10 rounds)
- JWT token authentication with 24-hour expiration
- Rate limiting (100 requests per 15 minutes)
- Helmet security headers
- CORS protection
- SQL injection prevention via Sequelize ORM
- XSS protection through input sanitization

#### Database Schema
- Users table with authentication and profile data
- Organisations table with multi-currency support
- OrgStructureLevels table for hierarchy (L1-L10)
- Exceptions table for audit exception tracking
- Personas table for user roles
- Proper foreign key relationships and indexes

### 🔧 Technical Details

#### Dependencies - Backend
- express: ^4.18.2
- sequelize: ^6.35.0
- sqlite3: ^5.1.6
- jsonwebtoken: ^9.0.2
- bcryptjs: ^2.4.3
- helmet: ^7.1.0
- cors: ^2.8.5
- express-rate-limit: ^7.1.5
- dotenv: ^16.3.1
- nodemailer: ^6.9.7
- multer: ^1.4.5-lts.1
- express-validator: ^7.0.1

#### Dependencies - Frontend
- react: ^18.2.0
- react-dom: ^18.2.0
- react-router-dom: ^6.20.0
- axios: ^1.6.2
- i18next: ^23.7.6
- react-i18next: ^13.5.0
- zustand: ^4.4.7
- vite: ^5.0.8

### 📊 Statistics
- Total Files: 50+
- Lines of Code: ~3,500+
- Documentation Pages: 8
- API Endpoints: 10
- React Components: 6
- Database Models: 5
- Languages Supported: 3
- Test Coverage: 0% (pending)

### 🎯 Known Limitations
- No user management UI (API ready)
- No organisation management UI (API ready)
- Limited exception management UI
- No file upload functionality
- No email notification system
- No reporting features
- No audit trail logging
- No unit/integration tests

### 🚀 Next Release (v1.1.0) - Planned
- User management UI
- User creation and modification forms
- Persona management interface
- User authorization templates
- Bulk user operations
- Enhanced error handling
- Loading states improvements
- Form validation enhancements

---

## [Unreleased]

### Planned Features
- User Management Module UI
- Organisation Management Module UI
- Exception Workflow Enhancement
- File Upload System
- Email Notification Service
- Reporting & Analytics
- Audit Trail Logging
- Unit & Integration Tests
- API Documentation (Swagger)
- Docker Configuration
- CI/CD Pipeline

### Future Enhancements
- Active Directory Integration
- Single Sign-On (SSO)
- Real-time Updates (WebSocket)
- Mobile Application
- Advanced Analytics Dashboard
- Data Export (Excel/PDF)
- Bulk Import Functionality
- Custom Report Builder
- Role Permission Customization
- Multi-tenant Support

---

## Version History

| Version | Date | Description |
|---------|------|-------------|
| 1.0.0 | 2024-02-05 | Initial release with core features |

---

## Migration Guide

### From SQLite to MySQL

If you're migrating from SQLite to MySQL:

1. Backup your SQLite database
2. Install mysql2: `npm install mysql2`
3. Update `server/.env` with MySQL credentials
4. Create MySQL database
5. Run seed script: `npm run seed`
6. Verify data migration

### Breaking Changes

None in this release.

---

## Support

For issues, questions, or contributions:
1. Check the documentation in the project root
2. Review IMPLEMENTATION_STATUS.md for feature status
3. Refer to DEVELOPMENT_GUIDE.md for coding guidelines

---

**Note**: This is the initial release. Future versions will include more features from the functional specification.
