import mongoose from 'mongoose'

const companySchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    unique: true, 
    lowercase: true,
    trim: true,
    minlength: 2,
    maxlength: 100
  },
  description: { 
    type: String, 
    default: '',
    maxlength: 2000
  },
  website: { 
    type: String, 
    default: '',
    validate: {
      validator: function(v) {
        if (!v) return true // Website is optional
        // Simple URL validation
        const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
        return urlRegex.test(v)
      },
      message: 'Please provide a valid website URL'
    }
  },
  email: { 
    type: String, 
    required: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    default: null
  },
  logo: { 
    type: String, 
    default: null // URL or base64 encoded
  },
  banner: { 
    type: String, 
    default: null // URL or base64 encoded
  },
  location: {
    type: {
      city: { type: String, default: '' },
      state: { type: String, default: '' },
      country: { type: String, default: '' }
    },
    default: {}
  },
  niche: {
    type: String,
    default: null // e.g., "Technology", "Finance", "Healthcare"
  },
  size: { 
    type: String, 
    enum: ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'],
    default: null
  },
  // Social & Professional Links
  linkedin: { 
    type: String, 
    default: null,
    validate: {
      validator: function(v) {
        if (!v) return true
        return /^(https?:\/\/)?(www\.)?linkedin\.com/.test(v)
      },
      message: 'Please provide a valid LinkedIn URL'
    }
  },
  twitter: { 
    type: String, 
    default: null 
  },
  github: { 
    type: String, 
    default: null 
  },
  createdBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true
  },
  recruiters: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  isApproved: { 
    type: Boolean, 
    default: false
  },
  isOnboarded: {
    type: Boolean,
    default: false
  },
  onboardingStep: { 
    type: Number, 
    default: 0 
  }, // 0: not started, 1-4: steps, 5: completed
  verificationToken: { 
    type: String, 
    default: null 
  },
  verificationTokenExpiry: { 
    type: Date, 
    default: null 
  },
  verifiedAt: { 
    type: Date, 
    default: null 
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true })

// Index for performance
companySchema.index({ name: 1 })
companySchema.index({ createdBy: 1 })

export const Company = mongoose.model('Company', companySchema)
