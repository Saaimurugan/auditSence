# Audit Sense - Project Structure & Architecture

## Overview
Full-stack Audit & Exception Management platform with React.js frontend and Node.js backend.

## Technology Stack

### Frontend
- **React 18** - UI library
- **React Router 6** - Client-side routing
- **Axios** - HTTP client
- **i18next** - Internationalization (EN/AR/FR)
- **Zustand** - State management
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **Sequelize ORM** - Database abstraction
- **SQLite/MySQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Helmet** - Security headers
- **Express Rate Limit** - API protection

## Directory Structure

```
audit-sense/
│
├── client/                          # React Frontend Application
│   ├── src/
│   │   ├── components/             # React Components
│   │   │   ├── Login.jsx          # Login page
│   │   │   ├── Login.css
│   │   │   ├── FirstLogin.jsx     # First-time credential update
│   │   │   ├── FirstLogin.css
│   │   │   ├── Dashboard.jsx      # Main dashboard
│   │   │   ├── Dashboard.css
│   │   │   ├── Layout.jsx         # App layout with navigation
│   │   │   ├── Layout.css
│   │   │   ├── LanguageSelector.jsx  # Language switcher
│   │   │   └── LanguageSelector.css
│   │   │
│   │   ├── i18n/                  # Internationalization
│   │   │   ├── config.js          # i18next configuration
│   │   │   └── locales/
│   │   │       ├── en.json        # English translations
│   │   │       ├── ar.json        # Arabic translations
│   │   │       └── fr.json        # French translations
│   │   │
│   │   ├── store/                 # State Management
│   │   │   └── authStore.js       # Authentication state (Zustand)
│   │   │
│   │   ├── App.jsx                # Main app component with routing
│   │   ├── App.css                # Global styles
│   │   └── main.jsx               # Application entry point
│   │
│   ├── index.html                 # HTML template
│   ├── vite.config.js             # Vite configuration
│   └── package.json               # Frontend dependencies
│
├── server/                         # Node.js Backend Application
│   ├── config/
│   │   └── database.js            # Sequelize database configuration
│   │
│   ├── models/                    # Database Models (Sequelize)
│   │   ├── index.js               # Model associations
│   │   ├── User.js                # User model
│   │   ├── Organisation.js        # Organisation model
│   │   ├── OrgStructureLevel.js   # Org hierarchy levels
│   │   ├── Exception.js           # Exception model
│   │   └── Persona.js             # User persona/role model
│   │
│   ├── routes/                    # API Routes
│   │   ├── auth.js                # Authentication endpoints
│   │   ├── organisations.js       # Organisation CRUD
│   │   └── exceptions.js          # Exception management
│   │
│   ├── middleware/
│   │   └── auth.js                # JWT authentication middleware
│   │
│   ├── scripts/
│   │   └── seed.js                # Database seeding script
│   │
│   ├── server.js                  # Express server entry point
│   ├── .env                       # Environment variables
│   ├── .env.example               # Environment template
│   └── package.json               # Backend dependencies
│
├── .gitignore                     # Git ignore rules
├── package.json                   # Root package (scripts)
├── README.md                      # Project overview
├── SETUP.md                       # Setup instructions
├── PROJECT_STRUCTURE.md           # This file
├── install.bat                    # Windows installation script
└── start.bat                      # Windows start script
```

## Database Schema

### Users Table
- id (PK)
- userId (unique)
- username
- password (hashed)
- email (unique)
- mobile
- whatsappEnabled
- employeeId
- designation
- personaId (FK → Personas)
- reportingManagerId (FK → Users)
- organisationId (FK → Organisations)
- locationId
- isAdmin
- isActive
- isFirstLogin
- lastLogin
- timestamps

### Organisations Table
- id (PK)
- orgCode (unique)
- shortName
- fullName
- country
- state
- city
- transactionCurrency
- reportingCurrency
- primaryLanguage
- secondaryLanguage
- logoUrl
- financialYearStart
- financialYearEnd
- workingDays (JSON)
- isActive
- timestamps

### OrgStructureLevels Table
- id (PK)
- organisationId (FK)
- levelNumber (1-10)
- shortName
- fullName
- isActive
- timestamps

### Exceptions Table
- id (PK)
- exceptionId (unique)
- organisationId
- statusId
- classificationId
- riskLevelId
- assignedToId (FK → Users)
- createdById (FK → Users)
- responseDueDate
- exceptionData
- auditorNotes
- attachments (JSON)
- isManual
- closedAt
- closedById
- timestamps

### Personas Table
- id (PK)
- organisationId
- name
- role
- requiresLicense
- isActive
- timestamps

## API Endpoints

### Authentication (`/api/auth`)
```
POST   /login           - User login
POST   /first-login     - Update first-time credentials
GET    /me              - Get current user info
```

### Organisations (`/api/organisations`)
```
GET    /                - List all organisations
POST   /                - Create organisation (Admin)
GET    /:id/levels      - Get structure levels
POST   /:id/levels      - Create structure level (Admin)
```

### Exceptions (`/api/exceptions`)
```
GET    /dashboard       - Get dashboard metrics
GET    /                - List exceptions (with filters)
POST   /                - Create manual exception
PUT    /:id             - Update exception
```

## Authentication Flow

1. **Login**
   - User submits userId + password
   - Server validates credentials
   - Returns JWT token + user info
   - Token stored in localStorage
   - Axios sets Authorization header

2. **First Login**
   - Detected via `isFirstLogin` flag
   - User forced to update credentials
   - New userId, username, password
   - Flag set to false
   - New token issued

3. **Protected Routes**
   - All API routes (except login) require JWT
   - Middleware validates token
   - Extracts user from token
   - Attaches to req.user

4. **Admin Routes**
   - Additional check for `isAdmin` flag
   - Returns 403 if not admin

## State Management

### Zustand Store (authStore.js)
```javascript
{
  user: null,              // Current user object
  token: string,           // JWT token
  isAuthenticated: bool,   // Auth status
  login: fn,               // Login action
  logout: fn,              // Logout action
  updateFirstLogin: fn,    // Update credentials
  fetchUser: fn            // Refresh user data
}
```

## Internationalization

### Supported Languages
- **English (en)** - Default, LTR
- **Arabic (ar)** - RTL support
- **French (fr)** - LTR

### Implementation
- i18next for translations
- Language stored in localStorage
- RTL detection for Arabic
- Language selector in navbar
- All UI text translated

### Translation Keys Structure
```
app.*           - App-level text
auth.*          - Authentication
nav.*           - Navigation
dashboard.*     - Dashboard
organisation.*  - Organisation module
exception.*     - Exception module
common.*        - Common UI elements
```

## Security Features

1. **Password Security**
   - bcrypt hashing (10 rounds)
   - Automatic hashing on create/update
   - Never returned in API responses

2. **JWT Authentication**
   - Signed tokens with secret
   - 24-hour expiration
   - Stored in localStorage
   - Sent in Authorization header

3. **API Protection**
   - Helmet security headers
   - CORS configuration
   - Rate limiting (100 req/15min)
   - Input validation

4. **Database Security**
   - Sequelize ORM (SQL injection protection)
   - Parameterized queries
   - Connection pooling

## Database Migration Path

### SQLite → MySQL
The application is designed for easy migration:

1. **ORM Abstraction**
   - Sequelize handles dialect differences
   - Same models work for both databases

2. **Configuration Change**
   - Update `.env` file
   - Install mysql2 driver
   - No code changes needed

3. **Data Types**
   - Compatible types used
   - JSON fields supported in both

## Development Workflow

### Local Development
```bash
# Install dependencies
npm run install-all

# Setup database
cd server && npm run seed

# Start dev servers
npm run dev
```

### Adding New Features
1. Create model in `server/models/`
2. Add routes in `server/routes/`
3. Create React component in `client/src/components/`
4. Add translations in `client/src/i18n/locales/`
5. Update routing in `App.jsx`

### Database Changes
1. Modify model files
2. Run `npm run seed` to recreate
3. Or use Sequelize migrations for production

## Performance Considerations

1. **Frontend**
   - Vite for fast builds
   - Code splitting with React Router
   - Lazy loading for routes
   - Minimal bundle size

2. **Backend**
   - Connection pooling
   - Indexed database fields
   - Rate limiting
   - Efficient queries with Sequelize

3. **Database**
   - Proper indexes on foreign keys
   - Unique constraints
   - JSON fields for flexible data

## Future Enhancements

### Planned Features
- [ ] User management UI
- [ ] Organisation structure tree view
- [ ] Exception workflow automation
- [ ] File upload for exceptions
- [ ] Email notifications
- [ ] Audit trail logging
- [ ] Advanced reporting
- [ ] Export to Excel/PDF
- [ ] Real-time updates (WebSocket)
- [ ] Mobile responsive design improvements

### Scalability
- Microservices architecture
- Redis caching
- Message queue for notifications
- CDN for static assets
- Load balancing

## Testing Strategy

### Unit Tests
- Model validation
- API endpoint logic
- Authentication middleware
- Utility functions

### Integration Tests
- API endpoint flows
- Database operations
- Authentication flow

### E2E Tests
- User login flow
- Exception creation
- Dashboard navigation

## Deployment

### Production Build
```bash
# Build frontend
cd client
npm run build

# Start backend
cd ../server
NODE_ENV=production node server.js
```

### Environment Variables
- Set production JWT_SECRET
- Configure production database
- Set SMTP credentials
- Update CORS origins

### Recommended Hosting
- **Frontend**: Vercel, Netlify, AWS S3+CloudFront
- **Backend**: AWS EC2, Heroku, DigitalOcean
- **Database**: AWS RDS (MySQL), PlanetScale

## Support & Maintenance

### Logging
- Console logs in development
- File logs in production
- Error tracking (Sentry recommended)

### Monitoring
- API response times
- Database query performance
- Error rates
- User activity

### Backup Strategy
- Daily database backups
- File upload backups
- Configuration backups
