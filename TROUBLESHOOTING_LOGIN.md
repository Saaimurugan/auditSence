# Login Troubleshooting Guide

## Issue: Login Not Working

### Quick Checklist

1. **Is the server running?**
   ```bash
   # Check if server is running on port 5000
   # Open browser and go to: http://localhost:5000/health
   # Should return: {"status":"OK","timestamp":"..."}
   ```

2. **Is the database seeded?**
   ```bash
   cd server
   node scripts/seed.js
   ```
   
   This creates:
   - Organization: "AuditSense"
   - User ID: ADMIN001
   - Password: kbsdkljjbsd234

3. **Start the application**
   ```bash
   # From project root
   npm run dev
   ```
   
   Or manually:
   ```bash
   # Terminal 1 - Start backend
   cd server
   npm run dev
   
   # Terminal 2 - Start frontend
   cd client
   npm run dev
   ```

### Login Credentials

After seeding the database, use these credentials:

- **Organization Name**: AuditSense
- **User ID**: ADMIN001
- **Password**: kbsdkljjbsd234
- **Authenticator Code**: 123456 (any 6 digits)

### Common Issues

#### 1. "Failed to fetch organisations"
- Server is not running
- Check: http://localhost:5000/api/organisations/public
- Solution: Start the server with `npm run dev`

#### 2. "Invalid organization"
- Organization name doesn't match database
- Check database has "AuditSense" organization
- Solution: Run seed script

#### 3. "Invalid credentials"
- Wrong User ID or password
- User ID is case-sensitive (ADMIN001)
- Solution: Verify credentials or reseed database

#### 4. "Invalid authentication code"
- Code must be exactly 6 digits
- Solution: Enter any 6-digit number (e.g., 123456)

#### 5. Network errors
- CORS issues
- Server not accessible
- Solution: Check server is running on port 5000

### Testing Steps

1. **Test Server Health**
   ```bash
   curl http://localhost:5000/health
   ```

2. **Test Organizations Endpoint**
   ```bash
   curl http://localhost:5000/api/organisations/public
   ```
   
   Should return:
   ```json
   [{"id":1,"shortName":"AuditSense","fullName":"AuditSense Corporation"}]
   ```

3. **Test Login Endpoint**
   ```bash
   curl -X POST http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{
       "organisationName": "AuditSense",
       "userId": "ADMIN001",
       "password": "kbsdkljjbsd234",
       "authenticationCode": "123456"
     }'
   ```

### Browser Console Errors

Open browser DevTools (F12) and check Console tab for errors:

- **CORS errors**: Server CORS not configured properly
- **404 errors**: Server not running or wrong URL
- **Network errors**: Server not accessible
- **401 errors**: Invalid credentials

### Database Reset

If all else fails, reset the database:

```bash
cd server
# Delete the database
del database.sqlite

# Reseed
node scripts/seed.js
```

### Port Conflicts

If port 5000 is already in use:

1. Find process using port 5000:
   ```bash
   netstat -ano | findstr :5000
   ```

2. Kill the process or change port in `server/.env`:
   ```
   PORT=5001
   ```

3. Update frontend API calls to use new port

### Still Not Working?

1. Check server logs for errors
2. Check browser console for errors
3. Verify all dependencies are installed:
   ```bash
   npm run install-all
   ```
4. Try clearing browser cache and localStorage
5. Try a different browser

### Contact Support

If issue persists:
- Email: info@auditsense.com
- Phone: +971 333 666 999
