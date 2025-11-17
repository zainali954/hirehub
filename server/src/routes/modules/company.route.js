import { Router } from 'express'
import {
  createCompany,
  updateCompany,
  getCompanyInfo,
  checkCompanyOnboardingStatus,
  approveCompany,
  getAllCompanies,
  getUserCompany
} from '../../services/company.service.js'
import { authenticate, authorize, checkPermission } from '../../middleware/auth.middleware.js'

const router = Router()

// POST /api/v1/company/onboard - Company creates initial profile (right after email verification)
router.post('/onboard', authenticate, authorize('company'), async (req, res) => {
  try {
    const { name, email, description, website, location, size } = req.body

    if (!name) {
      return res.status(400).json({
        ok: false,
        error: 'Company name is required'
      })
    }

    if (!email) {
      return res.status(400).json({
        ok: false,
        error: 'Company email is required'
      })
    }

    const result = await createCompany(req.user.userId, {
      name,
      email,
      description,
      website,
      location,
      size
    })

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
    console.error('Company onboard error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// GET /api/v1/company/onboarding-status - Check if company needs onboarding
router.get('/onboarding-status', authenticate, async (req, res) => {
  try {
    const result = await checkCompanyOnboardingStatus(req.user.userId)

    if (!result.success) {
      return res.status(500).json({
        ok: false,
        error: result.error
      })
    }

    res.json({
      ok: true,
      needsOnboarding: result.needsOnboarding,
      company: result.company
    })
  } catch (error) {
    console.error('Onboarding status error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// GET /api/v1/company/me - Get current user's company
router.get('/me', authenticate, authorize('company'), async (req, res) => {
  try {
    const result = await getUserCompany(req.user.userId)

    if (!result.success) {
      return res.status(404).json({
        ok: false,
        error: result.error
      })
    }

    res.json({
      ok: true,
      company: result.company
    })
  } catch (error) {
    console.error('Get company error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// PUT /api/v1/company/:companyId - Update company details
router.put('/:companyId', authenticate, authorize('company', 'admin'), async (req, res) => {
  try {
    const { description, website, logo, banner, location, size, email, phone, niche, linkedin, twitter, github, onboardingStep } = req.body

    const result = await updateCompany(req.params.companyId, req.user.userId, {
      description,
      website,
      logo,
      banner,
      location,
      size,
      email,
      phone,
      niche,
      linkedin,
      twitter,
      github,
      onboardingStep
    })

    if (!result.success) {
      return res.status(400).json({
        ok: false,
        error: result.error
      })
    }

    res.json({
      ok: true,
      message: 'Company updated successfully',
      company: result.company
    })
  } catch (error) {
    console.error('Update company error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// GET /api/v1/company/:companyId - Get company info (public)
router.get('/:companyId', async (req, res) => {
  try {
    const result = await getCompanyInfo(req.params.companyId)

    if (!result.success) {
      return res.status(404).json({
        ok: false,
        error: result.error
      })
    }

    res.json({
      ok: true,
      company: result.company
    })
  } catch (error) {
    console.error('Get company info error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// PATCH /api/v1/company/:companyId/approve - Admin approve company
router.patch('/:companyId/approve', authenticate, authorize('admin'), checkPermission('manage_companies'), async (req, res) => {
  try {
    const { isApproved } = req.body

    if (typeof isApproved !== 'boolean') {
      return res.status(400).json({
        ok: false,
        error: 'isApproved must be a boolean'
      })
    }

    const result = await approveCompany(req.params.companyId, isApproved)

    if (!result.success) {
      return res.status(400).json({
        ok: false,
        error: result.error
      })
    }

    res.json({
      ok: true,
      message: `Company ${isApproved ? 'approved' : 'rejected'} successfully`,
      company: result.company
    })
  } catch (error) {
    console.error('Approve company error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// GET /api/v1/company - Get all companies (admin only)
router.get('/', authenticate, authorize('admin'), checkPermission('view_companies'), async (req, res) => {
  try {
    const filters = {
      isApproved: req.query.isApproved === 'true' ? true : req.query.isApproved === 'false' ? false : undefined,
      isOnboarded: req.query.isOnboarded === 'true' ? true : req.query.isOnboarded === 'false' ? false : undefined
    }

    const result = await getAllCompanies(filters)

    if (!result.success) {
      return res.status(500).json({
        ok: false,
        error: result.error
      })
    }

    res.json({
      ok: true,
      companies: result.companies
    })
  } catch (error) {
    console.error('Get all companies error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

export default router
