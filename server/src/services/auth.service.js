import bcryptjs from 'bcryptjs'
import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production'
const JWT_EXPIRE = process.env.JWT_EXPIRE || '7d'

// Validate password
export function validatePassword(password) {
  const minLength = 8
  if (password.length < minLength) {
    return { valid: false, error: `Password must be at least ${minLength} characters` }
  }
  return { valid: true }
}

// Hash password with bcrypt
export async function hashPassword(password) {
  const salt = await bcryptjs.genSalt(10)
  return bcryptjs.hash(password, salt)
}

// Compare password with hash
export async function comparePassword(password, hash) {
  return bcryptjs.compare(password, hash)
}

// Generate verification token and hash it
export function generateVerificationToken() {
  const token = crypto.randomBytes(32).toString('hex')
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex')
  const tokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours
  
  return { token, hashedToken, tokenExpiry }
}

// Generate JWT token
export function generateJWT(userId, role = 'user', companyId = null) {
  return jwt.sign({ 
    userId, 
    role, 
    companyId 
  }, JWT_SECRET, { expiresIn: JWT_EXPIRE })
}

// Verify JWT token
export function verifyJWT(token) {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch (error) {
    return null
  }
}

// Sign up user
export async function signupUser(fullName, email, password, role = 'user') {
  const validation = validatePassword(password)
  if (!validation.valid) {
    return { success: false, error: validation.error }
  }

  // Check if user exists
  const existingUser = await User.findOne({ email: email.toLowerCase() })
  if (existingUser) {
    return { success: false, error: 'Email already registered' }
  }

  // Hash password
  const passwordHash = await hashPassword(password)

  // Generate verification token
  const { token, hashedToken, tokenExpiry } = generateVerificationToken()

  try {
    // Create user
    const user = await User.create({
      fullName,
      email: email.toLowerCase(),
      passwordHash,
      role: role, // 'user' for seekers or 'company' for recruiters
      verificationToken: hashedToken,
      verificationTokenExpiry: tokenExpiry,
      isVerified: false
    })

    return { 
      success: true, 
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      },
      verificationToken: token // Send the unhashed token to user
    }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Verify user email
export async function verifyUserEmail(userId, token) {
  try {
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex')
    
    const user = await User.findById(userId)
    if (!user) {
      return { success: false, error: 'User not found' }
    }

    if (user.isVerified) {
      return { success: false, error: 'Email already verified' }
    }

    if (user.verificationToken !== hashedToken) {
      return { success: false, error: 'Invalid verification token' }
    }

    if (new Date() > user.verificationTokenExpiry) {
      return { success: false, error: 'Verification token expired' }
    }

    user.isVerified = true
    user.verificationToken = null
    user.verificationTokenExpiry = null
    await user.save()

    // Generate JWT token for the user
    const jwtToken = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    )

    return { 
      success: true, 
      message: 'Email verified successfully',
      token: jwtToken,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      }
    }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Resend verification email
export async function resendVerificationEmail(userId) {
  try {
    const user = await User.findById(userId)
    if (!user) {
      return { success: false, error: 'User not found' }
    }

    if (user.isVerified) {
      return { success: false, error: 'Email already verified' }
    }

    // Generate new verification token
    const { token, hashedToken, tokenExpiry } = generateVerificationToken()

    user.verificationToken = hashedToken
    user.verificationTokenExpiry = tokenExpiry
    await user.save()

    return { 
      success: true, 
      verificationToken: token 
    }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Login user
export async function loginUser(email, password) {
  try {
    const user = await User.findOne({ email: email.toLowerCase() })
    if (!user) {
      return { success: false, error: 'Invalid email or password' }
    }

    const isPasswordValid = await comparePassword(password, user.passwordHash)
    if (!isPasswordValid) {
      return { success: false, error: 'Invalid email or password' }
    }

    const token = generateJWT(user._id, user.role, user.companyId)

    return {
      success: true,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        companyId: user.companyId,
        isVerified: user.isVerified
      },
      token
    }
  } catch (error) {
    return { success: false, error: error.message }
  }
}
