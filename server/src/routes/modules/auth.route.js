import { Router } from 'express'
import { 
  signupUser, 
  verifyUserEmail, 
  resendVerificationEmail, 
  loginUser 
} from '../../services/auth.service.js'
import { sendVerificationEmail } from '../../services/email.service.js'
import { authenticate } from '../../middleware/auth.middleware.js'

const router = Router()

// Signup endpoint
router.post('/signup', async (req, res) => {
  try {
    const { fullName, email, password, role = 'user' } = req.body

    // Validate input
    if (!fullName || !email || !password) {
      return res.status(400).json({ 
        ok: false, 
        error: 'Full name, email, and password are required' 
      })
    }

    // Validate role
    if (!['user', 'company'].includes(role)) {
      return res.status(400).json({ 
        ok: false, 
        error: 'Invalid role. Must be "user" or "company"' 
      })
    }

    // Sign up user
    const result = await signupUser(fullName, email, password, role)
    if (!result.success) {
      return res.status(400).json({ ok: false, error: result.error })
    }

    // Send verification email
    const emailResult = await sendVerificationEmail(
      email,
      fullName,
      result.user.id,
      result.verificationToken
    )

    if (!emailResult.success) {
      return res.status(500).json({ 
        ok: false, 
        error: 'User created but failed to send verification email' 
      })
    }

    res.status(201).json({
      ok: true,
      message: 'User registered successfully. Please check your email to verify your account.',
      user: result.user
    })
  } catch (error) {
    console.error('Signup error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// Verify email endpoint
router.post('/verify', async (req, res) => {
  try {
    const { userId, token } = req.body

    if (!userId || !token) {
      return res.status(400).json({ 
        ok: false, 
        error: 'User ID and verification token are required' 
      })
    }

    const result = await verifyUserEmail(userId, token)
    if (!result.success) {
      return res.status(400).json({ ok: false, error: result.error })
    }

    // Set token in cookie
    res.cookie('token', result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    })

    res.json({
      ok: true,
      message: result.message,
      token: result.token,
      user: result.user
    })
  } catch (error) {
    console.error('Verify error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// Resend verification email endpoint
router.post('/resend-verification', async (req, res) => {
  try {
    const userId = req.body.userId || req.headers['x-user-id']

    if (!userId) {
      return res.status(400).json({ ok: false, error: 'User ID is required' })
    }

    const result = await resendVerificationEmail(userId)
    if (!result.success) {
      return res.status(400).json({ ok: false, error: result.error })
    }

    // Get user to send email
    const { User } = await import('../../models/User.js')
    const user = await User.findById(userId)

    const emailResult = await sendVerificationEmail(
      user.email,
      user.fullName,
      userId,
      result.verificationToken
    )

    if (!emailResult.success) {
      return res.status(500).json({ 
        ok: false, 
        error: 'Failed to send verification email' 
      })
    }

    res.json({
      ok: true,
      message: 'Verification email sent successfully'
    })
  } catch (error) {
    console.error('Resend verification error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ 
        ok: false, 
        error: 'Email and password are required' 
      })
    }

    const result = await loginUser(email, password)
    if (!result.success) {
      return res.status(401).json({ ok: false, error: result.error })
    }

    // Set JWT token in cookie
    res.cookie('token', result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    })

    res.json({
      ok: true,
      message: 'Logged in successfully',
      token: result.token,
      user: result.user
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// Logout endpoint
router.post('/logout', authenticate, (req, res) => {
  res.clearCookie('token')
  res.json({
    ok: true,
    message: 'Logged out successfully'
  })
})

// Get current user endpoint (authenticated)
router.get('/me', authenticate, async (req, res) => {
  try {
    const { User } = await import('../../models/User.js')
    const user = await User.findById(req.user.userId).select('-passwordHash -verificationToken')

    if (!user) {
      return res.status(404).json({ 
        ok: false, 
        error: 'User not found'
      })
    }

    res.json({
      ok: true,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        companyId: user.companyId,
        isVerified: user.isVerified,
        createdAt: user.createdAt
      }
    })
  } catch (error) {
    console.error('Get user error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// Update user role (for role selection after signup)
router.patch('/update-role', authenticate, async (req, res) => {
  try {
    const { User } = await import('../../models/User.js')
    const { generateJWT } = await import('../../services/auth.service.js')
    const { role } = req.body

    if (!role || !['jobseeker', 'company'].includes(role)) {
      return res.status(400).json({
        ok: false,
        error: 'Invalid role. Must be either "jobseeker" or "company"'
      })
    }

    const user = await User.findById(req.user.userId)
    if (!user) {
      return res.status(404).json({
        ok: false,
        error: 'User not found'
      })
    }

    // Update user role
    user.role = role
    await user.save()

    // Generate new JWT token with updated role
    const newToken = generateJWT(user._id, user.role, user.companyId)

    // Set new token in cookie
    res.cookie('token', newToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    })

    res.json({
      ok: true,
      message: 'Role updated successfully',
      token: newToken,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        companyId: user.companyId
      }
    })
  } catch (error) {
    console.error('Update role error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// Check verification status endpoint (no auth required)
// Used after signup/verification when user has not logged in yet
router.get('/check-verification/:userId', async (req, res) => {
  try {
    const { userId } = req.params

    if (!userId) {
      return res.status(400).json({ 
        ok: false, 
        error: 'User ID is required' 
      })
    }

    const { User } = await import('../../models/User.js')
    const user = await User.findById(userId).select('isVerified role companyId')

    if (!user) {
      return res.status(404).json({ 
        ok: false, 
        error: 'User not found' 
      })
    }

    res.json({
      ok: true,
      isVerified: user.isVerified,
      role: user.role,
      companyId: user.companyId,
      message: user.isVerified ? 'Email verified' : 'Email not yet verified'
    })
  } catch (error) {
    console.error('Check verification error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

export default router
