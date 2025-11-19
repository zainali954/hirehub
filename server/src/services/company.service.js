import { Company } from '../models/Company.js'
import { User } from '../models/User.js'
import { deleteFromCloudinary } from './cloudinary.service.js'

// Create a new company
export async function createCompany(userId, companyData) {
  try {
    const { name, email, description, website, location, size } = companyData

    // Validate required fields
    if (!email) {
      return { success: false, error: 'Company email is required' }
    }

    // Check if company name already exists
    const existingCompany = await Company.findOne({ name: name.toLowerCase().trim() })
    if (existingCompany) {
      return { success: false, error: 'Company name already exists' }
    }

    // Validate website if provided
    if (website) {
      const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
      if (!urlRegex.test(website)) {
        return { success: false, error: 'Invalid website URL' }
      }
    }

    // Create company
    const company = await Company.create({
      name: name.toLowerCase().trim(),
      email: email.toLowerCase().trim(),
      description: description || '',
      website: website || '',
      location: location || {},
      size: size || null,
      createdBy: userId,
      recruiters: [userId],
      isApproved: false,
      isOnboarded: false
    })

    // Update user with companyId
    await User.findByIdAndUpdate(userId, { 
      companyId: company._id,
      role: 'company'
    })

    return {
      success: true,
      company: {
        _id: company._id,
        name: company.name,
        email: company.email,
        description: company.description,
        website: company.website,
        location: company.location,
        size: company.size,
        isApproved: company.isApproved,
        isOnboarded: company.isOnboarded
      }
    }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Helper function to extract Cloudinary public ID from URL
const extractPublicIdFromUrl = (url) => {
  try {
    if (!url || typeof url !== 'string') return null
    
    // Cloudinary URL format: https://res.cloudinary.com/cloud_name/image/upload/v1234567890/folder/public_id.ext
    const urlParts = url.split('/')
    const uploadIndex = urlParts.findIndex(part => part === 'upload')
    if (uploadIndex === -1) return null
    
    // Get everything after 'upload/v{version}/' or 'upload/'
    let pathAfterUpload = urlParts.slice(uploadIndex + 1).join('/')
    
    // Remove version if present (starts with 'v' followed by numbers)
    if (pathAfterUpload.match(/^v\d+\//)) {
      pathAfterUpload = pathAfterUpload.replace(/^v\d+\//, '')
    }
    
    // Remove file extension
    const publicId = pathAfterUpload.replace(/\.[^/.]+$/, '')
    return publicId
  } catch (error) {
    console.error('Error extracting public ID from URL:', url, error)
    return null
  }
}

// Update company (onboarding complete)
export async function updateCompany(companyId, userId, updateData) {
  try {
    const company = await Company.findById(companyId)
    if (!company) {
      return { success: false, error: 'Company not found' }
    }

    // Check if user is authorized (creator or admin)
    const user = await User.findById(userId)
    if (company.createdBy.toString() !== userId && user.role !== 'admin') {
      return { success: false, error: 'Not authorized to update this company' }
    }

    // Handle Cloudinary asset cleanup for logo and banner updates
    const assetsToCleanup = []
    
    if (updateData.logo && updateData.logo !== company.logo && company.logo) {
      const oldLogoPublicId = extractPublicIdFromUrl(company.logo)
      if (oldLogoPublicId) {
        assetsToCleanup.push({ publicId: oldLogoPublicId, type: 'logo' })
      }
    }
    
    if (updateData.banner && updateData.banner !== company.banner && company.banner) {
      const oldBannerPublicId = extractPublicIdFromUrl(company.banner)
      if (oldBannerPublicId) {
        assetsToCleanup.push({ publicId: oldBannerPublicId, type: 'banner' })
      }
    }

    // Update allowed fields
    const allowedFields = ['description', 'website', 'logo', 'banner', 'location', 'size', 'email', 'phone', 'niche', 'linkedin', 'twitter', 'github', 'onboardingStep']
    Object.keys(updateData).forEach(key => {
      if (allowedFields.includes(key)) {
        company[key] = updateData[key]
      }
    })

    // Mark as onboarded if step 4 is completed
    if (updateData.onboardingStep === 4) {
      company.isOnboarded = true
    }
    
    await company.save()

    // Clean up old Cloudinary assets after successful update
    if (assetsToCleanup.length > 0) {
      try {
        const cleanupPromises = assetsToCleanup.map(async (asset) => {
          return deleteFromCloudinary(asset.publicId, 'image')
        })
        
        const results = await Promise.allSettled(cleanupPromises)
        
        results.forEach((result, index) => {
          if (result.status === 'fulfilled' && result.value?.success) {
            console.log(`Successfully deleted old ${assetsToCleanup[index].type} from Cloudinary`)
          } else if (result.status === 'rejected') {
            console.error(`Failed to delete old ${assetsToCleanup[index].type} from Cloudinary:`, result.reason)
          }
        })
      } catch (error) {
        console.error('Error cleaning up old company assets from Cloudinary:', error)
        // Continue even if cleanup fails
      }
    }

    return {
      success: true,
      company: {
        _id: company._id,
        name: company.name,
        description: company.description,
        website: company.website,
        logo: company.logo,
        banner: company.banner,
        location: company.location,
        size: company.size,
        isApproved: company.isApproved,
        isOnboarded: company.isOnboarded
      }
    }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Get company info
export async function getCompanyInfo(companyId) {
  try {
    const company = await Company.findById(companyId)
      .populate('createdBy', 'fullName email')
      .populate('recruiters', 'fullName email')

    if (!company) {
      return { success: false, error: 'Company not found' }
    }

    return {
      success: true,
      company
    }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Check if company needs onboarding
export async function checkCompanyOnboardingStatus(userId) {
  try {
    const user = await User.findById(userId)
    if (!user || user.role !== 'company' || !user.companyId) {
      return {
        success: true,
        needsOnboarding: false,
        company: null
      }
    }

    const company = await Company.findById(user.companyId)
    if (!company) {
      return {
        success: true,
        needsOnboarding: true,
        company: null
      }
    }

    return {
      success: true,
      needsOnboarding: !company.isOnboarded,
      company: {
        _id: company._id,
        name: company.name,
        isOnboarded: company.isOnboarded,
        isApproved: company.isApproved
      }
    }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Admin: Approve/Reject company
export async function approveCompany(companyId, isApproved) {
  try {
    const company = await Company.findByIdAndUpdate(
      companyId,
      { isApproved },
      { new: true }
    )

    if (!company) {
      return { success: false, error: 'Company not found' }
    }

    return {
      success: true,
      company
    }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Get all companies (admin)
export async function getAllCompanies(filters = {}) {
  try {
    const query = {}
    if (filters.isApproved !== undefined) query.isApproved = filters.isApproved
    if (filters.isOnboarded !== undefined) query.isOnboarded = filters.isOnboarded

    const companies = await Company.find(query)
      .populate('createdBy', 'fullName email')
      .sort({ createdAt: -1 })

    return {
      success: true,
      companies
    }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Get user's company
export async function getUserCompany(userId) {
  try {
    const user = await User.findById(userId)
    if (!user || !user.companyId) {
      return { success: false, error: 'User does not have a company' }
    }

    const company = await Company.findById(user.companyId)
      .populate('recruiters', 'fullName email')

    if (!company) {
      return { success: false, error: 'Company not found' }
    }

    return {
      success: true,
      company
    }
  } catch (error) {
    return { success: false, error: error.message }
  }
}
