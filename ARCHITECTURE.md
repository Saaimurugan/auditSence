# Audit Sense - System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                          │
│  ┌────────────────────────────────────────────────────────┐ │
│  │              React.js Application (Port 5173)          │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐            │ │
│  │  │  Login   │  │Dashboard │  │ Exception│            │ │
│  │  │  Page    │  │   Page   │  │   Page   │            │ │
│  │  └──────────┘  └──────────┘  └──────────┘            │ │
│  │                                                         │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │         i18next (EN / AR / FR)                   │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                                                         │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │         Zustand State Management                 │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/REST API
                            │ (Axios)
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                        SERVER LAYER                          │
│  ┌────────────────────────────────────────────────────────┐ │
│  │           Node.js + Express.js (Port 3000)             │ │
│  │                                                         │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │              Security Middleware                 │ │ │
│  │  │  • Helmet  • CORS  • Rate Limit                 │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                                                         │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │           Authentication Middleware              │ │ │
│  │  │              JWT Verification                    │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  │                                                         │ │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐              │ │
│  │  │  Auth   │  │  Org    │  │Exception│              │ │
│  │  │ Routes  │  │ Routes  │  │ Routes  │              │ │
│  │  └─────────┘  └─────────┘  └─────────┘              │ │
│  │                                                         │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │            Sequelize ORM Layer                   │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ SQL Queries
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      DATABASE LAYER                          │
│  ┌────────────────────────────────────────────────────────┐ │
│  │              SQLite / MySQL Database                   │ │
│  │                                                         │ │
│  │  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐   │ │
│  │  │Users │  │ Org  │  │Levels│  │Except│  │Person│   │ │
│  │  │Table │  │Table │  │Table │  │Table │  │Table │   │ │
│  │  └──────┘  └──────┘  └──────┘  └──────┘  └──────┘   │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Request Flow

### 1. Authentication Flow
```
User Login Request
       │
       ▼
┌─────────────────┐
│  Login.jsx      │  User enters credentials
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  authStore.js   │  Calls login action
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Axios POST     │  /api/auth/login
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  auth.js Route  │  Validates credentials
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  User Model     │  Query database
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  bcrypt.compare │  Verify password
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  JWT Sign       │  Generate token
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Response       │  Return token + user
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  authStore      │  Store token in localStorage
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Navigate       │  Redirect to dashboard
└─────────────────┘
```

### 2. Protected API Request Flow
```
Dashboard Load
       │
       ▼
┌─────────────────┐
│  Dashboard.jsx  │  useEffect hook
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Axios GET      │  /api/exceptions/dashboard
│                 │  Header: Authorization: Bearer TOKEN
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  auth.js        │  Middleware extracts token
│  Middleware     │  Verifies JWT signature
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  User Model     │  Find user by decoded ID
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  exceptions.js  │  Route handler executes
│  Route          │  Query exceptions
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Exception      │  Database query
│  Model          │  Count by status
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Response       │  Return metrics JSON
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Dashboard.jsx  │  Update state, render UI
└─────────────────┘
```

## Database Relationships

```
┌──────────────────┐
│  Organisations   │
│  ──────────────  │
│  id (PK)         │◄─────────┐
│  orgCode         │          │
│  shortName       │          │
│  fullName        │          │
│  country         │          │
└──────────────────┘          │
         ▲                    │
         │                    │
         │                    │
         │                    │
┌────────┴─────────┐          │
│  OrgStructure    │          │
│  Levels          │          │
│  ──────────────  │          │
│  id (PK)         │          │
│  organisationId  │──────────┘
│  levelNumber     │
│  shortName       │
│  fullName        │
└──────────────────┘


┌──────────────────┐          ┌──────────────────┐
│    Personas      │          │  Organisations   │
│  ──────────────  │          │  ──────────────  │
│  id (PK)         │◄────┐    │  id (PK)         │◄────┐
│  organisationId  │     │    └──────────────────┘     │
│  name            │     │                              │
│  role            │     │                              │
└──────────────────┘     │                              │
                         │                              │
                         │                              │
                    ┌────┴──────────┐                   │
                    │     Users     │                   │
                    │  ───────────  │                   │
                    │  id (PK)      │                   │
                    │  userId       │                   │
                    │  username     │                   │
                    │  password     │                   │
                    │  email        │                   │
                    │  personaId    │───────────────────┘
                    │  organisationId│──────────────────┘
                    │  reportingMgrId│──┐
                    │  isAdmin      │  │
                    └───────┬───────┘  │
                            ▲          │
                            │          │
                            └──────────┘
                         (Self-reference)


┌──────────────────┐          ┌──────────────────┐
│     Users        │          │     Users        │
│  ──────────────  │          │  ──────────────  │
│  id (PK)         │◄────┐    │  id (PK)         │◄────┐
└──────────────────┘     │    └──────────────────┘     │
                         │                              │
                         │                              │
                    ┌────┴──────────┐                   │
                    │   Exceptions  │                   │
                    │  ───────────  │                   │
                    │  id (PK)      │                   │
                    │  exceptionId  │                   │
                    │  statusId     │                   │
                    │  assignedToId │───────────────────┘
                    │  createdById  │───────────────────┘
                    │  riskLevelId  │
                    │  dueDate      │
                    └───────────────┘
```

## Component Hierarchy

```
App.jsx
│
├── BrowserRouter
│   │
│   ├── Route: /login
│   │   └── Login.jsx
│   │       └── LanguageSelector.jsx
│   │
│   ├── Route: /first-login
│   │   └── FirstLogin.jsx
│   │
│   └── Route: / (Protected)
│       └── Layout.jsx
│           ├── Navbar
│           │   ├── Brand
│           │   ├── Navigation Links
│           │   ├── LanguageSelector.jsx
│           │   └── User Info + Logout
│           │
│           └── Outlet (Main Content)
│               │
│               ├── Route: /dashboard
│               │   └── Dashboard.jsx
│               │       └── Metric Cards
│               │
│               ├── Route: /organisations
│               │   └── (Coming Soon)
│               │
│               ├── Route: /exceptions
│               │   └── (Coming Soon)
│               │
│               └── Route: /users
│                   └── (Coming Soon)
```

## State Management Flow

```
┌─────────────────────────────────────────────────────────┐
│                    Zustand Store                         │
│                   (authStore.js)                         │
│  ─────────────────────────────────────────────────────  │
│                                                          │
│  State:                                                  │
│    • user: null | UserObject                            │
│    • token: string | null                               │
│    • isAuthenticated: boolean                           │
│                                                          │
│  Actions:                                                │
│    • login(userId, password)                            │
│    • logout()                                            │
│    • updateFirstLogin(credentials)                      │
│    • fetchUser()                                         │
│                                                          │
└─────────────────────────────────────────────────────────┘
                          │
                          │ Used by
                          ▼
        ┌─────────────────────────────────┐
        │                                 │
        ▼                                 ▼
┌───────────────┐              ┌───────────────┐
│  Login.jsx    │              │  Layout.jsx   │
│               │              │               │
│  • login()    │              │  • user       │
│               │              │  • logout()   │
└───────────────┘              └───────────────┘
        │                                 │
        ▼                                 ▼
┌───────────────┐              ┌───────────────┐
│ FirstLogin.jsx│              │ Dashboard.jsx │
│               │              │               │
│ • update()    │              │  • user       │
└───────────────┘              └───────────────┘
```

## Security Layers

```
┌─────────────────────────────────────────────────────────┐
│                    Layer 1: Network                      │
│  • CORS (Cross-Origin Resource Sharing)                 │
│  • Rate Limiting (100 requests / 15 minutes)            │
│  • Helmet (Security Headers)                            │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                Layer 2: Authentication                   │
│  • JWT Token Verification                               │
│  • Token Expiration Check (24 hours)                    │
│  • User Active Status Check                             │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                Layer 3: Authorization                    │
│  • Role-Based Access Control (Admin/User)               │
│  • Resource Ownership Validation                        │
│  • Organisation Scope Validation                        │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                  Layer 4: Data Access                    │
│  • Sequelize ORM (SQL Injection Prevention)             │
│  • Parameterized Queries                                │
│  • Input Validation & Sanitization                      │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                  Layer 5: Data Storage                   │
│  • Password Hashing (bcrypt, 10 rounds)                 │
│  • Sensitive Data Encryption                            │
│  • Database Access Control                              │
└─────────────────────────────────────────────────────────┘
```

## Internationalization Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    i18next Core                          │
│  ─────────────────────────────────────────────────────  │
│                                                          │
│  Configuration:                                          │
│    • Default Language: en                               │
│    • Fallback Language: en                              │
│    • Storage: localStorage                              │
│                                                          │
└─────────────────────────────────────────────────────────┘
                          │
                          │ Loads
                          ▼
        ┌─────────────────────────────────┐
        │                                 │
        ▼                                 ▼
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│   en.json     │  │   ar.json     │  │   fr.json     │
│               │  │               │  │               │
│  English      │  │  Arabic       │  │  French       │
│  (Default)    │  │  (RTL)        │  │  (LTR)        │
└───────────────┘  └───────────────┘  └───────────────┘
                          │
                          │ Used by
                          ▼
        ┌─────────────────────────────────┐
        │      useTranslation Hook        │
        │         t('key.path')           │
        └─────────────────────────────────┘
                          │
                          │ In Components
                          ▼
        ┌─────────────────────────────────┐
        │  All React Components           │
        │  • Login.jsx                    │
        │  • Dashboard.jsx                │
        │  • Layout.jsx                   │
        │  • etc.                         │
        └─────────────────────────────────┘
```

## Deployment Architecture (Production)

```
┌─────────────────────────────────────────────────────────┐
│                      CDN / Edge                          │
│                  (CloudFront / Vercel)                   │
│  • Static Assets (JS, CSS, Images)                      │
│  • Global Distribution                                   │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                   Load Balancer                          │
│                  (AWS ALB / Nginx)                       │
│  • SSL Termination                                       │
│  • Request Distribution                                  │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
        ┌─────────────────────────────────┐
        │                                 │
        ▼                                 ▼
┌───────────────┐              ┌───────────────┐
│  App Server 1 │              │  App Server 2 │
│  (Node.js)    │              │  (Node.js)    │
│  Port 3000    │              │  Port 3000    │
└───────────────┘              └───────────────┘
        │                                 │
        └─────────────┬───────────────────┘
                      │
                      ▼
        ┌─────────────────────────────────┐
        │      Database Server            │
        │      (MySQL / RDS)              │
        │  • Master-Slave Replication     │
        │  • Automated Backups            │
        └─────────────────────────────────┘
```

## Data Flow Summary

1. **User Action** → React Component
2. **Component** → Zustand Store Action
3. **Store Action** → Axios HTTP Request
4. **Axios** → Express Route Handler
5. **Route Handler** → Auth Middleware (if protected)
6. **Middleware** → Verify JWT & Load User
7. **Route Handler** → Sequelize Model Method
8. **Model** → Database Query (SQLite/MySQL)
9. **Database** → Return Results
10. **Model** → Transform Data
11. **Route Handler** → Send JSON Response
12. **Axios** → Receive Response
13. **Store Action** → Update State
14. **Component** → Re-render with New Data
