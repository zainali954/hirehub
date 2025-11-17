# 🚀 Company Onboarding - Quick Start

## For Frontend Developers

### 1. Using Reusable Form Components

```jsx
import FormInput from '../../components/form/FormInput'
import FormTextarea from '../../components/form/FormTextarea'
import FormSelect from '../../components/form/FormSelect'
import FormButton from '../../components/form/FormButton'
import FormError from '../../components/form/FormError'

// In your component:
<FormInput
  label="Field Label"
  name="fieldName"
  value={form.fieldName}
  onChange={handleChange}
  error={errors.fieldName}
  required
  helperText="Optional help text"
/>

<FormTextarea
  label="Long Text"
  name="description"
  value={form.description}
  onChange={handleChange}
  maxLength={2000}
/>

<FormSelect
  label="Dropdown"
  name="size"
  options={[
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' }
  ]}
  value={form.size}
  onChange={handleChange}
/>

<FormButton type="submit" loading={loading} fullWidth>
  Submit
</FormButton>

<FormError message={error} onDismiss={() => setError(null)} />
```

### 2. Step Indicator for Multi-Step Forms

```jsx
import StepIndicator from '../../components/form/StepIndicator'

const steps = [
  { id: 'step1', label: 'Step 1' },
  { id: 'step2', label: 'Step 2' },
  { id: 'step3', label: 'Step 3' }
]

<StepIndicator steps={steps} currentStep={currentStep} />
```

### 3. Form Validation Pattern

```jsx
const validateStep = (step) => {
  const newErrors = {}

  if (step === 0) {
    if (!form.name.trim()) {
      newErrors.name = 'Name is required'
    }
  }

  setErrors(newErrors)
  return Object.keys(newErrors).length === 0
}

// Before moving to next step:
if (validateStep(currentStep)) {
  setCurrentStep(prev => prev + 1)
}
```

### 4. Role-Based Redirect Pattern

```jsx
// In Verify.jsx or similar:
import { useLocation } from 'react-router-dom'

const location = useLocation()
const userRole = location.state?.role

// After verification:
if (userRole === 'company') {
  navigate('/onboarding')
} else {
  navigate('/dashboard')
}
```

---

## For Backend Developers

### 1. Company Service Pattern

```javascript
import { Company } from '../models/Company.js'

export async function createCompany(userId, companyData) {
  const { name, description, website, location, size } = companyData

  // Validate unique name
  const existing = await Company.findOne({ 
    name: name.toLowerCase().trim() 
  })
  if (existing) {
    return { success: false, error: 'Company name already exists' }
  }

  // Create document
  const company = await Company.create({
    name: name.toLowerCase().trim(),
    description,
    website,
    location,
    size,
    createdBy: userId,
    recruiters: [userId],
    isApproved: false,
    isOnboarded: false
  })

  // Update user
  await User.findByIdAndUpdate(userId, { 
    companyId: company._id,
    role: 'company'
  })

  return { success: true, company }
}
```

### 2. Company Route Pattern

```javascript
import { Router } from 'express'
import { authenticate, authorize } from '../../middleware/auth.middleware.js'
import { createCompany } from '../../services/company.service.js'

const router = Router()

router.post('/onboard', authenticate, authorize('company'), async (req, res) => {
  try {
    const result = await createCompany(req.user.userId, req.body)
    
    if (!result.success) {
      return res.status(400).json({
        ok: false,
        error: result.error
      })
    }

    res.status(201).json({
      ok: true,
      message: 'Company onboarded successfully',
      company: result.company
    })
  } catch (error) {
    console.error('Error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

export default router
```

### 3. Company Schema Pattern

```javascript
import mongoose from 'mongoose'

const companySchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true,
    trim: true
  },
  description: { 
    type: String, 
    required: true,
    maxlength: 2000
  },
  website: { 
    type: String,
    validate: {
      validator: function(v) {
        if (!v) return true
        const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
        return urlRegex.test(v)
      },
      message: 'Invalid website URL'
    }
  },
  location: {
    city: String,
    state: String,
    country: String
  },
  size: { 
    type: String,
    enum: ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+']
  },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  recruiters: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  isApproved: { type: Boolean, default: false },
  isOnboarded: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true })

// Indices for performance
companySchema.index({ name: 1 })
companySchema.index({ createdBy: 1 })

export const Company = mongoose.model('Company', companySchema)
```

---

## API Endpoints Reference

### Authentication
```
POST   /api/v1/auth/signup          - Create account with role
POST   /api/v1/auth/verify          - Verify email
GET    /api/v1/auth/me              - Get current user
POST   /api/v1/auth/logout          - Logout
```

### Company Management
```
POST   /api/v1/company/onboard      - Create company (during onboarding)
GET    /api/v1/company/onboarding-status - Check if needs onboarding
GET    /api/v1/company/me           - Get user's company
PUT    /api/v1/company/:id          - Update company
GET    /api/v1/company/:id          - Get company (public)
PATCH  /api/v1/company/:id/approve  - Admin: Approve company
GET    /api/v1/company              - Admin: List all companies
```

---

## Database Queries

### Get pending companies (for admin)
```javascript
const pending = await Company.find({ isApproved: false })
```

### Get user's company
```javascript
const user = await User.findById(userId).populate('companyId')
```

### Update company approval
```javascript
await Company.findByIdAndUpdate(companyId, { isApproved: true })
```

---

## Common Validation Rules

### Company Name
- ✅ Required
- ✅ Unique (case-insensitive)
- ✅ Min 2 chars, Max 100 chars
- ✅ Trimmed and lowercased before save

### Description
- ✅ Required
- ✅ Min 50 chars
- ✅ Max 2000 chars
- ✅ Trimmed

### Website
- ✅ Optional
- ✅ Must match URL regex if provided
- ✅ Support http:// and https://

### Company Size
- ✅ Required
- ✅ Must be one of enum values
- ✅ Options: '1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'

### Location
- ✅ City: Required
- ✅ State/Province: Optional
- ✅ Country: Required

---

## Error Handling

### Frontend
```javascript
try {
  const response = await api.post('/api/v1/company/onboard', data)
  if (response.data.ok) {
    toast.success('Success!')
    navigate('/company/dashboard')
  }
} catch (error) {
  const errorMsg = error.response?.data?.error || 'Unknown error'
  toast.error(errorMsg)
  setError(errorMsg)
}
```

### Backend
```javascript
// Always return consistent format
res.status(400).json({
  ok: false,
  error: 'Specific error message'
})

res.status(201).json({
  ok: true,
  message: 'Success message',
  company: { ... }
})
```

---

## Next Steps / Future Features

1. **Logo Upload**: Allow companies to upload logos
2. **Banner Upload**: Allow companies to upload banner images
3. **Company Verification**: Verify company domain email
4. **Social Links**: Add LinkedIn, Twitter, GitHub fields
5. **Team Management**: Add recruiters to company
6. **Company Settings**: Allow editing company details after onboarding
7. **Approval Notifications**: Email companies when approved/rejected

---

## File Locations

| File | Purpose |
|------|---------|
| `server/src/models/Company.js` | Company schema |
| `server/src/services/company.service.js` | Business logic |
| `server/src/routes/modules/company.route.js` | API endpoints |
| `client/src/pages/auth/CompanyOnboarding.jsx` | Onboarding page |
| `client/src/components/form/` | Reusable components |

---

## Testing Commands

### Test Signup as Company
```bash
curl -X POST http://localhost:5000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test Corp",
    "email": "test@testcorp.com",
    "password": "TestPass123",
    "role": "company"
  }'
```

### Test Onboarding
```bash
curl -X POST http://localhost:5000/api/v1/company/onboard \
  -H "Content-Type: application/json" \
  -H "Cookie: token=YOUR_JWT_TOKEN" \
  -d '{
    "name": "Test Corp",
    "description": "We are a great company with 50+ employees. Founded in 2020.",
    "website": "https://testcorp.com",
    "location": {
      "city": "San Francisco",
      "state": "California",
      "country": "United States"
    },
    "size": "51-200"
  }'
```

---

**Need Help?** Check the detailed guide: `COMPANY_ONBOARDING_GUIDE.md`

