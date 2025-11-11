import { verifyJWT } from '../services/auth.service.js'

export function authenticate(req, res, next) {
  try {
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ ok: false, error: 'No token provided' })
    }

    const decoded = verifyJWT(token)
    if (!decoded) {
      return res.status(401).json({ ok: false, error: 'Invalid or expired token' })
    }

    req.user = decoded
    next()
  } catch (error) {
    res.status(401).json({ ok: false, error: 'Authentication failed' })
  }
}

export function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ ok: false, error: 'Not authenticated' })
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ ok: false, error: 'Access denied' })
    }

    next()
  }
}
