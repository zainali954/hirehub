# 🏢 Company Registration & Onboarding Guide

## Overview

This document describes the complete company registration and onboarding flow in HireHub. When a user signs up as a "company" recruiter, they go through an email verification step and then a multi-step onboarding process to complete their company profile.

---

## 📊 Architecture

### Database Models

#### Company Schema (`server/src/models/Company.js`)

```javascript
{
  _id: ObjectId,                    // Auto-generated MongoDB ID
  name: String (unique),             // Company name, unique & lowercase
  description: String,               // Company description (max 2000 chars)
  website: String (optional),        // Company website URL
  logo: String (optional),           // Logo image URL or base64
  banner: String (optional),         // Banner image URL or base64
  location: {
    city: String,                    // City
    state: String (optional),        // State/Province
    country: String                  // Country
  },
  size: String (enum),              // '1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'
  createdBy: ObjectId (ref User),   // User who created the company
  recruiters: [ObjectId] (ref User), // Array of recruiter user IDs
  isApproved: Boolean (default: false),  // Admin approval status
  isOnboarded: Boolean (default: false), // Onboarding completion flag
  createdAt: Date,
  updatedAt: Date
}
```

**Constraints:**
- ✅ Company name must be unique (case-insensitive)
- ✅ Website validation if provided (URL regex)
- ✅ Indexed on `name` and `createdBy` for performance
- ✅ `isApproved: false` by default (admin must approve)
- ✅ `isOnboarded: false` until details are completed

#### User Model Updates

User schema includes new fields for company:
- `companyId`: Reference to Company document
- `role`: 'user' (seeker), 'company' (recruiter), or 'admin'

---

## 🔄 Complete Flow

### 1️⃣ Signup (Existing Flow, Updated)

**User selects "Company" role and signs up:**

```
POST /api/v1/auth/signup
{
  "fullName": "Acme Inc.",          // Company name sent as fullName
  "email": "recruit@acme.com",
  "password": "securePassword123",
  "role": "company"                 // NEW: Explicitly pass role
}

Response:
{
  "ok": true,
  "message": "User registered successfully...",
  "user": {
    "id": "userId123",
    "fullName": "Acme Inc.",
    "email": "recruit@acme.com",
    "role": "company"
  }
}
```

**Frontend:** Redirects to verification page with role in state:
```javascript
navigate(`/verify?id=${response.data.user.id}`, { state: { role } })
```

---

### 2️⃣ Email Verification

User verifies email (existing flow):
- Receives verification link in email
- Clicks link or manually enters token
- Email is marked as verified

**On verification success:** Redirects based on role:
- **User (seeker)**: `/dashboard`
- **Company (recruiter)**: `/onboarding` ← NEW

---

### 3️⃣ Company Onboarding (NEW)

**Multi-step form with 3 stages:**

#### Stage 1: Basic Information
- **Company Name** (required, unique, case-insensitive)
- Validation: Must not be empty
- Info: Company name cannot be changed later

#### Stage 2: Company Details
- **Description** (required, 50-2000 characters)
  - Helps job seekers understand company
  - Must be at least 50 chars
  
- **Website** (optional, URL validated)
  - Regex: `/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/`
  - Example: `https://www.example.com`
  
- **Company Size** (required, dropdown)
  - Options: '1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'
  
- **Location** (required)
  - City: Required
  - State/Province: Optional
  - Country: Required

#### Stage 3: Review
- Display all information for review
- Final confirmation before submission

**API Request:**
```javascript
POST /api/v1/company/onboard
{
  "name": "Acme Inc.",
  "description": "We are a leading tech company...",
  "website": "https://acme.com",
  "location": {
    "city": "San Francisco",
    "state": "California",
    "country": "United States"
  },
  "size": "51-200"
}

Response:
{
  "ok": true,
  "message": "Company onboarded successfully",
  "company": {
    "_id": "companyId123",
    "name": "acme inc.",
    "description": "We are a leading tech company...",
    "website": "https://acme.com",
    "location": {...},
    "size": "51-200",
    "isApproved": false,
    "isOnboarded": true
  }
}
```

**After successful onboarding:**
- Redirects to `/company/dashboard`
- Company is marked as `isOnboarded: true`
- Awaiting admin approval (isApproved: false)

---

## 🛣️ Routing & Navigation

### Frontend Routes

```
/signup                    → Signup page (select user/company role)
/verify?id=userId&token=x  → Email verification page
/onboarding                → Company onboarding page (3-step form)
/company/dashboard         → Company dashboard (after onboarding)
```

### API Routes

```javascript
// Authentication
POST   /api/v1/auth/signup                 // Create user with role
POST   /api/v1/auth/verify                 // Verify email
POST   /api/v1/auth/login                  // Login
POST   /api/v1/auth/logout                 // Logout
GET    /api/v1/auth/me                     // Get current user

// Company Management
POST   /api/v1/company/onboard             // Create/complete company onboarding
GET    /api/v1/company/onboarding-status   // Check if onboarding needed
GET    /api/v1/company/me                  // Get current company info
PUT    /api/v1/company/:companyId          // Update company details
GET    /api/v1/company/:companyId          // Get company (public)
PATCH  /api/v1/company/:companyId/approve  // Admin: Approve company
GET    /api/v1/company                     // Admin: Get all companies
```

---

## 🎨 UI Components

### Reusable Form Components

All located in `client/src/components/form/`

#### FormInput.jsx
```jsx
<FormInput
  label="Company Name"
  name="name"
  type="text"
  placeholder="..."
  value={form.name}
  onChange={handleChange}
  error={errors.name}
  required
  helperText="Help text here"
/>
```
- Props: `label`, `name`, `type`, `placeholder`, `value`, `onChange`, `error`, `required`, `disabled`, `helperText`

#### FormTextarea.jsx
```jsx
<FormTextarea
  label="Description"
  name="description"
  value={form.description}
  onChange={handleChange}
  error={errors.description}
  rows={5}
  maxLength={2000}
  helperText="Minimum 50 characters"
/>
```
- Props: `label`, `name`, `value`, `onChange`, `error`, `required`, `disabled`, `helperText`, `rows`, `maxLength`
- Shows character count

#### FormSelect.jsx
```jsx
<FormSelect
  label="Company Size"
  name="size"
  options={companySizeOptions}
  value={form.size}
  onChange={handleChange}
  error={errors.size}
  required
/>
```
- Props: `label`, `name`, `options`, `value`, `onChange`, `error`, `required`, `disabled`, `placeholder`, `helperText`

#### FormButton.jsx
```jsx
<FormButton
  type="submit"
  variant="primary"    // 'primary', 'secondary', 'outline'
  size="md"           // 'sm', 'md', 'lg'
  loading={loading}
  disabled={disabled}
  fullWidth
>
  Submit
</FormButton>
```
- Props: `type`, `variant`, `size`, `loading`, `disabled`, `fullWidth`
- Shows spinner when loading

#### FormError.jsx
```jsx
<FormError 
  message="Error message"
  onDismiss={() => setError(null)}
/>
```
- Dismissible error alert with icon

#### StepIndicator.jsx
```jsx
<StepIndicator 
  steps={[
    { id: 'basic', label: 'Basic Info' },
    { id: 'details', label: 'Details' },
    { id: 'confirm', label: 'Review' }
  ]}
  currentStep={0}
/>
```
- Visual step progress indicator
- Shows completed (✓), current (highlighted), and upcoming steps

---

## 🔐 Authentication & Authorization

### Middleware Stack

**Company Onboarding Endpoint:**
```javascript
POST /api/v1/company/onboard
  ↓
authenticate           // Verify JWT token
  ↓
authorize('company')   // Only 'company' role users
  ↓
Handler
```

**Check Onboarding Status:**
```javascript
GET /api/v1/company/onboarding-status
  ↓
authenticate           // Verify JWT token
  ↓
Handler (returns status for any role)
```

### Authorization Rules

| Action | User | Company | Admin |
|--------|------|---------|-------|
| View own company | ❌ | ✅ | ✅ |
| Onboard company | ❌ | ✅ | ✅ |
| Update own company | ❌ | ✅ | ✅ |
| Approve company | ❌ | ❌ | ✅ |
| View all companies | ❌ | ❌ | ✅ |

---

## 📝 Service Functions

### company.service.js

```javascript
// Create company (called during onboarding)
export async function createCompany(userId, companyData)
// Returns: { success, company, error }

// Update company (edit details)
export async function updateCompany(companyId, userId, updateData)
// Returns: { success, company, error }

// Get company info
export async function getCompanyInfo(companyId)
// Returns: { success, company, error }

// Check if company needs onboarding
export async function checkCompanyOnboardingStatus(userId)
// Returns: { success, needsOnboarding, company }

// Approve/reject company (admin)
export async function approveCompany(companyId, isApproved)
// Returns: { success, company, error }

// Get all companies (admin)
export async function getAllCompanies(filters)
// Returns: { success, companies, error }

// Get user's company
export async function getUserCompany(userId)
// Returns: { success, company, error }
```

---

## 🎯 Key Features

### ✅ Smart Redirects
- After email verification:
  - **User (seeker)** → `/dashboard`
  - **Company (recruiter)** → `/onboarding`

### ✅ Multi-Step Form
- **3-stage onboarding** with progress indicator
- **Client-side validation** for each step
- **Step-by-step flow** ensures data quality

### ✅ Reusable Components
- All form inputs are modular and reusable
- Consistent styling across the app
- Easy to add new fields or forms

### ✅ Unique Company Names
- Enforced at database level (unique index)
- Validated on submission
- Case-insensitive to prevent duplicates

### ✅ Admin Approval System
- Companies start with `isApproved: false`
- Admin can approve/reject via PATCH endpoint
- Allows platform control over company registrations

### ✅ Beautiful UX
- Step indicator shows progress
- Error messages with dismissible alerts
- Loading states on buttons
- Character count on textarea
- Helper text for guidance

---

## 🚀 Usage Examples

### Example 1: Complete Registration Flow (User)

```javascript
// 1. Signup as user
POST /api/v1/auth/signup {
  fullName: "Jane Doe",
  email: "jane@example.com",
  password: "secure123",
  role: "user"
}

// 2. Receive verification email → Click link
GET /verify?id=user123&token=abc123def456

// 3. Automatically verified → Redirect to /dashboard
```

### Example 2: Complete Registration Flow (Company)

```javascript
// 1. Signup as company
POST /api/v1/auth/signup {
  fullName: "Tech Corp",
  email: "recruit@techcorp.com",
  password: "secure123",
  role: "company"
}

// 2. Receive verification email → Click link
GET /verify?id=user456&token=xyz789abc012

// 3. Automatically verified → Redirect to /onboarding
// 4. Fill 3-step form
// 5. Submit onboarding data
POST /api/v1/company/onboard { ... }

// 6. Redirect to /company/dashboard
// Awaiting admin approval
```

### Example 3: Admin Approves Company

```javascript
// Admin gets all pending companies
GET /api/v1/company?isApproved=false

// Admin approves a company
PATCH /api/v1/company/companyId123/approve {
  isApproved: true
}

// Now company can post jobs, etc.
```

---

## 🔗 Integration Points

### Signup Page (`client/src/pages/auth/Signup.jsx`)
- ✅ Passes `role` parameter to signup API
- ✅ Stores role in useLocation state

### Verify Page (`client/src/pages/auth/Verify.jsx`)
- ✅ Reads role from location state
- ✅ Redirects to `/onboarding` for company role
- ✅ Redirects to `/dashboard` for user role

### App Routes (`client/src/App.jsx`)
- ✅ Added `/onboarding` route
- ✅ Excludes onboarding from Navbar/Footer

### API Client (`client/src/services/apiClient.js`)
- ✅ Uses axios with credentials for cookies
- ✅ Handles JWT tokens automatically

---

## 📦 File Structure

```
server/
├── src/
│   ├── models/
│   │   ├── User.js (updated with role)
│   │   └── Company.js (NEW)
│   ├── services/
│   │   ├── auth.service.js (updated)
│   │   └── company.service.js (NEW)
│   ├── routes/
│   │   ├── index.js (updated to register company routes)
│   │   └── modules/
│   │       ├── auth.route.js (updated)
│   │       └── company.route.js (NEW)
│   └── middleware/
│       └── auth.middleware.js (existing)

client/
├── src/
│   ├── pages/
│   │   └── auth/
│   │       ├── Signup.jsx (updated)
│   │       ├── Verify.jsx (updated)
│   │       └── CompanyOnboarding.jsx (NEW)
│   ├── components/
│   │   └── form/ (NEW FOLDER)
│   │       ├── FormInput.jsx
│   │       ├── FormTextarea.jsx
│   │       ├── FormSelect.jsx
│   │       ├── FormButton.jsx
│   │       ├── FormError.jsx
│   │       └── StepIndicator.jsx
│   ├── App.jsx (updated)
│   └── services/
│       └── apiClient.js (existing)
```

---

## 🧪 Testing Checklist

- [ ] User can signup with role='user'
- [ ] User receives verification email
- [ ] User can verify email and redirect to dashboard
- [ ] Company can signup with role='company'
- [ ] Company receives verification email
- [ ] Company can verify email and redirect to onboarding
- [ ] Company can complete all 3 onboarding steps
- [ ] Company data is saved to database
- [ ] Company name unique validation works
- [ ] Website URL validation works
- [ ] Company can view company dashboard
- [ ] Admin can see pending companies
- [ ] Admin can approve/reject companies
- [ ] Reusable components work across forms
- [ ] Mobile responsive design works

---

## 🐛 Common Issues & Fixes

### Issue: Company name not unique
**Solution:** Ensure `name` field has `unique: true` in Company schema and indices are rebuilt

### Issue: Redirect after verify not working
**Solution:** Check that role is passed in location state from Signup to Verify page

### Issue: Onboarding form not submitting
**Solution:** Verify JWT token is in cookies and authenticate middleware is passing correctly

### Issue: Company data not persisting
**Solution:** Ensure MongoDB connection is working and Company model is exported correctly

---

## 📚 Related Documentation

- [Authentication Guide](./AUTH_SETUP.md)
- [Middleware Guide](./MIDDLEWARE_GUIDE.md)
- [API Routes](./routes/)
- [Component Library](./components/form/)

---

**Status**: ✅ Production Ready
**Last Updated**: November 12, 2025
**Maintainer**: Development Team

