# Login System - Quick Reference Guide

## For Administrators

### Creating a Temporary Admin User

1. Open terminal in the project root
2. Run the command:
   ```bash
   node server/scripts/createTempAdmin.js <organisationId>
   ```
3. Note the generated credentials (they will be displayed in the terminal)
4. Provide these credentials to the user
5. **Important**: These credentials are for ONE-TIME USE ONLY

Example:
```bash
node server/scripts/createTempAdmin.js 1
```

Output:
```
========================================
TEMPORARY ADMIN CREDENTIALS CREATED
========================================
Organization: Acme Corp
User ID: ADMIN742
Password: A3F9E2D8B1C4
========================================

IMPORTANT:
- These credentials are for ONE-TIME USE ONLY
- User MUST change credentials on first login
- User MUST select admin status during setup
========================================
```

## For First-Time Users

### Step 1: Initial Login
1. Navigate to the login page
2. Select your organization (or it will be auto-filled if only one exists)
3. Enter the temporary User ID provided by ADS (format: ADMIN xxx)
4. Enter the temporary password
5. Enter a 6-digit authenticator code (currently accepts any 6 digits)
6. Click "Sign in"

### Step 2: Mandatory Profile Setup
After successful login, you will see a profile setup screen. You MUST:

1. **Create New User ID**
   - Choose a unique identifier
   - Case sensitive
   - Cannot be changed later without admin assistance

2. **Enter Username**
   - Your display name in the system

3. **Create New Password**
   - Minimum 8 characters
   - Must include uppercase letters
   - Must include lowercase letters
   - Must include numbers
   - Must include special characters (!@#$%^&*(),.?":{}|<>)

4. **Confirm Password**
   - Re-enter your new password

5. **Select Admin Status** ⚠️ REQUIRED
   - Check the "I am an Administrator" checkbox
   - First-time users MUST be admins
   - System will not save without this selection

6. Click "Complete Setup"

### Step 3: Access Dashboard
After completing the profile setup, you will be redirected to the dashboard.

## For Regular Users

### Standard Login Process
1. Navigate to the login page
2. Select your organization from the dropdown (or enter manually)
3. Enter your User ID (case sensitive)
4. Enter your password
5. Enter your 6-digit authenticator code
6. Optionally check "Remember me" to stay logged in
7. Click "Sign in"

### Forgot Credentials?
- **Forgot User ID?** Click the link below the password field
- **Forgot Password?** Click the link below the authenticator code field
- Contact support: info@auditsense.com | +971 333 666 999

## Login Form Fields

| Field | Required | Notes |
|-------|----------|-------|
| Organization Name | Yes | Auto-filled or dropdown based on available organizations |
| User ID | Yes | Case sensitive, unique identifier |
| Password | Yes | Masked by default, click eye icon to show/hide |
| Authenticator Code | Yes | 6-digit numeric code for MFA |
| Remember Me | No | Keeps you logged in across browser sessions |

## Troubleshooting

### "Invalid organization"
- Verify the organization name is correct
- Contact admin to ensure organization is active

### "Invalid credentials"
- Check User ID is correct (case sensitive)
- Verify password is correct
- Ensure you're selecting the correct organization

### "Invalid authentication code"
- Code must be exactly 6 digits
- Code must be numeric only
- Verify your authenticator app is synced

### "First-time user must be an admin"
- Check the "I am an Administrator" checkbox
- This is required for initial setup
- Cannot proceed without admin status

### "Password does not meet requirements"
- Ensure password is at least 8 characters
- Include uppercase and lowercase letters
- Include at least one number
- Include at least one special character

### "User ID already exists"
- Choose a different User ID
- User IDs must be unique across the system

## Security Best Practices

1. **Never share your credentials** with anyone
2. **Change temporary passwords immediately** on first login
3. **Use strong, unique passwords** that meet all requirements
4. **Enable MFA** and keep your authenticator device secure
5. **Log out** when finished, especially on shared computers
6. **Don't check "Remember me"** on public or shared computers
7. **Report suspicious activity** to your administrator immediately

## Technical Notes

### Session Management
- **Remember Me Checked**: Token stored in localStorage (persists across browser sessions)
- **Remember Me Unchecked**: Token stored in sessionStorage (cleared when browser closes)

### Token Expiration
- Default: 24 hours
- After expiration, you must log in again
- Active sessions are not automatically terminated

### Organization Selection
- **1 Organization**: Field auto-populates and is read-only
- **Multiple Organizations**: Dropdown menu appears
- **No Organizations**: Manual text entry (contact admin if this occurs)

## API Endpoints (For Developers)

### Public Endpoints (No Authentication)
- `GET /api/organisations/public` - Fetch active organizations

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/first-login` - First-time profile setup
- `GET /api/auth/me` - Get current user info (requires auth)

### Request Format: Login
```json
{
  "organisationName": "Acme Corp",
  "userId": "john.doe",
  "password": "SecurePass123!",
  "authenticationCode": "123456",
  "rememberMe": true
}
```

### Response Format: Login Success
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "userId": "john.doe",
    "username": "John Doe",
    "email": "john@example.com",
    "isAdmin": true,
    "isFirstLogin": false,
    "organisationId": 1,
    "organisationName": "Acme Corp"
  }
}
```

## Support Contact

**Email**: info@auditsense.com  
**Phone**: +971 333 666 999  
**Hours**: 24/7 Support Available
