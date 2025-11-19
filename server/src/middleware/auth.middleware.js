import { verifyJWT } from '../services/auth.service.js'

/**
 * Middleware: Authenticate
 * Decodes JWT token and extracts user info
 * JWT Payload: { userId, role, companyId }
 */
export function authenticate(req, res, next) {
  try {
    // Extract token from cookies or Authorization header
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ 
        ok: false, 
        error: 'No token provided',
        code: 'NO_TOKEN'
      })
    }

    // Verify JWT signature and expiry
    const decoded = verifyJWT(token)
    if (!decoded) {
      return res.status(401).json({ 
        ok: false, 
        error: 'Invalid or expired token',
        code: 'INVALID_TOKEN'
      })
    }

    // Attach decoded JWT to request
    req.user = {
      userId: decoded.userId,
      role: decoded.role,
      companyId: decoded.companyId || null
    }

    console.log(`[AUTH] User authenticated: ${req.user.userId} (${req.user.role})`)
    next()
  } catch (error) {
    console.error('[AUTH] Authentication error:', error.message)
    res.status(401).json({ 
      ok: false, 
      error: 'Authentication failed',
      code: 'AUTH_ERROR'
    })
  }
}

/**
 * Middleware: Authorize by Role
 * Checks if user has required role
 * Returns 403 if unauthorized
 * 
 * Usage: router.get('/admin', authenticate, authorize('admin'), handler)
 */
export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        ok: false, 
        error: 'Not authenticated',
        code: 'NOT_AUTHENTICATED'
      })
    }

    // Check if user's role is in allowed roles
    if (!allowedRoles.includes(req.user.role)) {
      console.warn(`[AUTH] Unauthorized access attempt: ${req.user.userId} (${req.user.role}) tried to access ${req.method} ${req.path}`)
      return res.status(403).json({ 
        ok: false, 
        error: 'Access denied - insufficient permissions',
        code: 'INSUFFICIENT_PERMISSIONS',
        requiredRoles: allowedRoles,
        userRole: req.user.role
      })
    }

    console.log(`[AUTH] Authorization granted: ${req.user.userId} (${req.user.role}) accessed ${req.method} ${req.path}`)
    next()
  }
}

/**
 * Middleware: Company Authorization
 * Checks if user owns the company or is admin
 * 
 * Usage: router.delete('/company/:companyId', authenticate, authorizeCompany, handler)
 */
export function authorizeCompany(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ 
      ok: false, 
      error: 'Not authenticated',
      code: 'NOT_AUTHENTICATED'
    })
  }

  const { companyId } = req.params
  
  // Admin has access to all companies
  if (req.user.role === 'admin') {
    return next()
  }

  // Company users can only access their own company
  if (req.user.role === 'company' && req.user.companyId === companyId) {
    return next()
  }

  console.warn(`[AUTH] Unauthorized company access: ${req.user.userId} tried to access company ${companyId}`)
  return res.status(403).json({ 
    ok: false, 
    error: 'You do not have permission to access this company',
    code: 'UNAUTHORIZED_COMPANY_ACCESS'
  })
}

/**
 * Middleware: Permission-based Authorization
 * Checks specific permissions beyond just role
 * 
 * Usage: router.post('/jobs/:jobId/delete', authenticate, checkPermission('delete_jobs'), handler)
 */
export function checkPermission(requiredPermission) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        ok: false, 
        error: 'Not authenticated',
        code: 'NOT_AUTHENTICATED'
      })
    }

    // Define role-based permissions
    const permissions = {
      admin: [
        'view_users',
        'delete_users',
        'view_companies',
        'manage_companies',
        'delete_companies',
        'view_jobs',
        'delete_jobs',
        'moderate_content',
        'system_settings'
      ],
      company: [
        'post_jobs',
        'edit_jobs',
        'delete_jobs',
        'view_applicants',
        'manage_company_profile',
        'view_analytics'
      ],
      user: [
        'view_jobs',
        'apply_jobs',
        'view_applications',
        'edit_profile',
        'save_jobs'
      ]
    }

    const userPermissions = permissions[req.user.role] || []

    if (!userPermissions.includes(requiredPermission)) {
      console.warn(`[AUTH] Permission denied: ${req.user.userId} lacks '${requiredPermission}' permission`)
      return res.status(403).json({ 
        ok: false, 
        error: `Permission denied - '${requiredPermission}' required`,
        code: 'PERMISSION_DENIED',
        requiredPermission,
        userRole: req.user.role
      })
    }

    console.log(`[AUTH] Permission granted: ${req.user.userId} has '${requiredPermission}' permission`)
    next()
  }
}

/**
 * Middleware: Verify Email before sensitive actions
 * Ensures user has verified email
 */
export function verifyEmailRequired(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ 
      ok: false, 
      error: 'Not authenticated',
      code: 'NOT_AUTHENTICATED'
    })
  }

  // Note: isVerified would be added to JWT or fetched from DB
  // For now, we're marking this as a placeholder
  if (!req.user.emailVerified) {
    return res.status(403).json({ 
      ok: false, 
      error: 'Email verification required for this action',
      code: 'EMAIL_NOT_VERIFIED'
    })
  }

  next()
}

/**
 * Middleware: Rate Limiting per user
 * Prevents abuse by limiting requests per user
 */
const userRequestCounts = new Map()
const RATE_LIMIT_WINDOW = 60 * 1000 // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 100

export function rateLimitPerUser(req, res, next) {
  if (!req.user) {
    return next()
  }

  const userId = req.user.userId
  const now = Date.now()
  
  if (!userRequestCounts.has(userId)) {
    userRequestCounts.set(userId, { count: 1, resetTime: now + RATE_LIMIT_WINDOW })
    return next()
  }

  const userData = userRequestCounts.get(userId)
  
  if (now > userData.resetTime) {
    userData.count = 1
    userData.resetTime = now + RATE_LIMIT_WINDOW
    return next()
  }

  if (userData.count >= RATE_LIMIT_MAX_REQUESTS) {
    console.warn(`[RATE_LIMIT] User ${userId} exceeded rate limit`)
    return res.status(429).json({ 
      ok: false, 
      error: 'Too many requests. Please try again later.',
      code: 'RATE_LIMIT_EXCEEDED',
      retryAfter: Math.ceil((userData.resetTime - now) / 1000)
    })
  }

  userData.count++
  next()
}

/**
 * Middleware: Optional Authentication
 * Tries to authenticate user but doesn't fail if no token provided
 * Useful for endpoints that work for both authenticated and anonymous users
 */
export function optionalAuthenticate(req, res, next) {
  try {
    // Extract token from cookies or Authorization header
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1]

    if (!token) {
      // No token provided, continue without user info
      req.user = null
      return next()
    }

    // Verify JWT signature and expiry
    const decoded = verifyJWT(token)
    if (!decoded) {
      // Invalid token, continue without user info
      req.user = null
      return next()
    }

    // Attach decoded JWT to request
    req.user = {
      userId: decoded.userId,
      role: decoded.role,
      companyId: decoded.companyId || null
    }

    console.log(`[AUTH] Optional auth - User authenticated: ${req.user.userId} (${req.user.role})`)
    next()
  } catch (error) {
    console.error('[AUTH] Optional authentication error:', error.message)
    // Don't fail, just continue without user info
    req.user = null
    next()
  }
}
