# Audit Sense - Development Guide

## 🎯 Getting Started Checklist

### Initial Setup
- [ ] Node.js installed (v18+)
- [ ] Run `install.bat` or manual installation
- [ ] Database seeded successfully
- [ ] Both servers running
- [ ] Can access frontend at http://localhost:5173
- [ ] Can login with ADMIN001

### First Development Session
- [ ] Explore the codebase structure
- [ ] Read PROJECT_STRUCTURE.md
- [ ] Test login flow
- [ ] Test language switching
- [ ] Check API endpoints with browser/Postman
- [ ] Review database schema

## 📝 Adding New Features

### 1. Adding a New Database Model

**Example: Adding a "Department" model**

```javascript
// server/models/Department.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Department = sequelize.define('Department', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  code: {
    type: DataTypes.STRING(20),
    unique: true,
    allowNull: false
  },
  organisationId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Organisations',
      key: 'id'
    }
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  timestamps: true
});

module.exports = Department;
```

**Update models/index.js:**
```javascript
const Department = require('./Department');

// Add associations
Organisation.hasMany(Department, { foreignKey: 'organisationId' });
Department.belongsTo(Organisation, { foreignKey: 'organisationId' });

module.exports = {
  // ... existing exports
  Department
};
```

### 2. Adding New API Routes

**Example: Department routes**

```javascript
// server/routes/departments.js
const express = require('express');
const { Department } = require('../models');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Get all departments
router.get('/', auth, async (req, res) => {
  try {
    const departments = await Department.findAll({
      where: { isActive: true }
    });
    res.json(departments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create department (Admin only)
router.post('/', auth, adminAuth, async (req, res) => {
  try {
    const department = await Department.create(req.body);
    res.status(201).json(department);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update department
router.put('/:id', auth, adminAuth, async (req, res) => {
  try {
    const department = await Department.findByPk(req.params.id);
    if (!department) {
      return res.status(404).json({ error: 'Department not found' });
    }
    await department.update(req.body);
    res.json(department);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Deactivate department
router.delete('/:id', auth, adminAuth, async (req, res) => {
  try {
    const department = await Department.findByPk(req.params.id);
    if (!department) {
      return res.status(404).json({ error: 'Department not found' });
    }
    await department.update({ isActive: false });
    res.json({ message: 'Department deactivated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

**Register routes in server.js:**
```javascript
const departmentRoutes = require('./routes/departments');
app.use('/api/departments', departmentRoutes);
```

### 3. Adding New React Component

**Example: Department List Component**

```jsx
// client/src/components/Departments.jsx
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import './Departments.css';

function Departments() {
  const { t } = useTranslation();
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const response = await axios.get('/api/departments');
      setDepartments(response.data);
    } catch (error) {
      console.error('Failed to fetch departments:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>{t('common.loading')}</div>;

  return (
    <div className="departments">
      <h1>{t('departments.title')}</h1>
      <div className="departments-list">
        {departments.map(dept => (
          <div key={dept.id} className="department-card">
            <h3>{dept.name}</h3>
            <p>{dept.code}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Departments;
```

**Add route in App.jsx:**
```jsx
import Departments from './components/Departments';

// Inside Routes
<Route path="departments" element={<Departments />} />
```

### 4. Adding Translations

**Update all three language files:**

```json
// client/src/i18n/locales/en.json
{
  "departments": {
    "title": "Departments",
    "create": "Create Department",
    "name": "Department Name",
    "code": "Department Code"
  }
}

// client/src/i18n/locales/ar.json
{
  "departments": {
    "title": "الأقسام",
    "create": "إنشاء قسم",
    "name": "اسم القسم",
    "code": "رمز القسم"
  }
}

// client/src/i18n/locales/fr.json
{
  "departments": {
    "title": "Départements",
    "create": "Créer un département",
    "name": "Nom du département",
    "code": "Code du département"
  }
}
```

## 🧪 Testing Your Changes

### Manual Testing Checklist
- [ ] Feature works in English
- [ ] Feature works in Arabic (check RTL)
- [ ] Feature works in French
- [ ] API returns correct data
- [ ] Error handling works
- [ ] Loading states display correctly
- [ ] Admin-only features blocked for non-admins
- [ ] Database updates correctly
- [ ] No console errors

### API Testing with curl

```bash
# Get departments
curl http://localhost:3000/api/departments \
  -H "Authorization: Bearer YOUR_TOKEN"

# Create department
curl -X POST http://localhost:3000/api/departments \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"IT Department","code":"IT001","organisationId":1}'

# Update department
curl -X PUT http://localhost:3000/api/departments/1 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Information Technology"}'
```

## 🎨 Styling Guidelines

### CSS Structure
```css
/* Component-specific styles */
.component-name {
  /* Container styles */
}

.component-name__element {
  /* Element styles (BEM notation) */
}

.component-name--modifier {
  /* Modifier styles */
}

/* Example */
.departments {
  padding: 24px;
}

.departments__list {
  display: grid;
  gap: 16px;
}

.department-card {
  background: white;
  padding: 16px;
  border-radius: 8px;
}
```

### Color Palette
```css
/* Primary Colors */
--primary: #1976d2;
--primary-dark: #1565c0;
--primary-light: #42a5f5;

/* Secondary Colors */
--secondary: #757575;
--secondary-dark: #616161;

/* Status Colors */
--success: #4caf50;
--warning: #ff9800;
--error: #f44336;
--info: #2196f3;

/* Neutral Colors */
--background: #f5f5f5;
--surface: #ffffff;
--text-primary: #333333;
--text-secondary: #666666;
--border: #dddddd;
```

## 🔐 Security Best Practices

### 1. Always Validate Input
```javascript
// Bad
router.post('/departments', async (req, res) => {
  const dept = await Department.create(req.body);
});

// Good
const { body, validationResult } = require('express-validator');

router.post('/departments', [
  body('name').trim().isLength({ min: 1, max: 100 }),
  body('code').trim().isLength({ min: 1, max: 20 }),
  body('organisationId').isInt()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // ... create department
});
```

### 2. Never Expose Sensitive Data
```javascript
// Bad
res.json(user);

// Good
const { password, ...userWithoutPassword } = user.toJSON();
res.json(userWithoutPassword);

// Or use Sequelize attributes
User.findAll({
  attributes: { exclude: ['password'] }
});
```

### 3. Use Parameterized Queries
```javascript
// Bad (SQL Injection risk)
sequelize.query(`SELECT * FROM users WHERE id = ${userId}`);

// Good (Sequelize handles this)
User.findByPk(userId);
User.findAll({ where: { id: userId } });
```

### 4. Implement Rate Limiting
```javascript
const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', apiLimiter);
```

## 📊 Database Best Practices

### 1. Always Use Transactions for Multiple Operations
```javascript
const t = await sequelize.transaction();

try {
  const user = await User.create({ ... }, { transaction: t });
  const profile = await Profile.create({ userId: user.id }, { transaction: t });
  
  await t.commit();
} catch (error) {
  await t.rollback();
  throw error;
}
```

### 2. Use Indexes for Frequently Queried Fields
```javascript
const User = sequelize.define('User', {
  email: {
    type: DataTypes.STRING,
    unique: true // Creates index
  }
}, {
  indexes: [
    {
      fields: ['organisationId', 'isActive']
    }
  ]
});
```

### 3. Use Eager Loading to Avoid N+1 Queries
```javascript
// Bad (N+1 problem)
const users = await User.findAll();
for (const user of users) {
  const org = await Organisation.findByPk(user.organisationId);
}

// Good (Single query with join)
const users = await User.findAll({
  include: [{ model: Organisation }]
});
```

## 🐛 Debugging Tips

### Backend Debugging
```javascript
// Add detailed logging
console.log('Request body:', req.body);
console.log('User:', req.user);
console.log('Query result:', result);

// Use try-catch with detailed errors
try {
  // ... code
} catch (error) {
  console.error('Error details:', {
    message: error.message,
    stack: error.stack,
    data: error.data
  });
  res.status(500).json({ error: error.message });
}
```

### Frontend Debugging
```javascript
// React DevTools
// Install: https://react.dev/learn/react-developer-tools

// Console logging
console.log('State:', state);
console.log('Props:', props);

// Network tab
// Check API requests/responses in browser DevTools

// Zustand DevTools
// Add to store:
import { devtools } from 'zustand/middleware';

const useStore = create(
  devtools((set) => ({
    // ... store
  }))
);
```

### Database Debugging
```javascript
// Enable SQL logging
const sequelize = new Sequelize({
  // ...
  logging: console.log // or custom function
});

// View generated SQL
const users = await User.findAll();
// Logs: SELECT * FROM Users WHERE ...
```

## 📦 Common Patterns

### 1. Error Handling Middleware
```javascript
// server/middleware/errorHandler.js
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      error: 'Validation error',
      details: err.errors.map(e => e.message)
    });
  }
  
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'Invalid token' });
  }
  
  res.status(500).json({ error: 'Internal server error' });
};

// In server.js
app.use(errorHandler);
```

### 2. Custom Hooks
```javascript
// client/src/hooks/useFetch.js
import { useState, useEffect } from 'react';
import axios from 'axios';

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(url)
      .then(response => setData(response.data))
      .catch(err => setError(err))
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}

// Usage
const { data, loading, error } = useFetch('/api/departments');
```

### 3. Protected Route Component
```javascript
// client/src/components/AdminRoute.jsx
import { Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

function AdminRoute({ children }) {
  const user = useAuthStore((state) => state.user);
  
  if (!user?.isAdmin) {
    return <Navigate to="/dashboard" />;
  }
  
  return children;
}

// Usage in App.jsx
<Route path="admin" element={
  <AdminRoute>
    <AdminPanel />
  </AdminRoute>
} />
```

## 🚀 Performance Optimization

### Frontend
- Use React.memo for expensive components
- Implement virtual scrolling for long lists
- Lazy load routes with React.lazy()
- Optimize images and assets
- Use production build for deployment

### Backend
- Implement caching (Redis)
- Use database indexes
- Paginate large result sets
- Compress responses (gzip)
- Use connection pooling

### Database
- Regular VACUUM (SQLite)
- Optimize queries with EXPLAIN
- Archive old data
- Regular backups

## 📚 Useful Resources

### Documentation
- React: https://react.dev
- Express: https://expressjs.com
- Sequelize: https://sequelize.org
- i18next: https://www.i18next.com

### Tools
- Postman: API testing
- DB Browser for SQLite: Database viewer
- React DevTools: Component debugging
- Redux DevTools: State debugging (works with Zustand)

## ✅ Pre-Commit Checklist

Before committing code:
- [ ] Code runs without errors
- [ ] All features tested manually
- [ ] Translations added for all languages
- [ ] No console.log statements (or commented)
- [ ] Code formatted consistently
- [ ] No sensitive data in code
- [ ] Database migrations work
- [ ] API endpoints documented
- [ ] Error handling implemented
- [ ] Loading states added
