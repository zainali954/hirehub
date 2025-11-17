import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  role: { type: String, default: 'user', enum: ['user', 'jobseeker', 'company', 'admin'] },
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', default: null },
  isVerified: { type: Boolean, default: false },
  verificationToken: { type: String, default: null },
  verificationTokenExpiry: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true })

// Index for performance
userSchema.index({ email: 1 })

export const User = mongoose.model('User', userSchema)



