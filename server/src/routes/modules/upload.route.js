import { Router } from 'express'
import { authenticate } from '../../middleware/auth.middleware.js'
import { uploadPostMedia, handleUploadError } from '../../middleware/upload.middleware.js'
import { uploadMultipleToCloudinary } from '../../services/cloudinary.service.js'

const router = Router()

// Upload media files (images/videos) for posts
router.post('/media', authenticate, uploadPostMedia, handleUploadError, async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        ok: false,
        error: 'No files uploaded'
      })
    }

    console.log(`Uploading ${req.files.length} files to Cloudinary...`)

    // Upload files to Cloudinary
    const uploadResults = await uploadMultipleToCloudinary(req.files)

    // Return the uploaded file URLs
    res.json({
      ok: true,
      message: `Successfully uploaded ${uploadResults.length} file(s)`,
      files: uploadResults.map(result => ({
        url: result.url,
        publicId: result.publicId,
        resourceType: result.resourceType,
        format: result.format,
        width: result.width,
        height: result.height,
        bytes: result.bytes,
        originalName: result.originalName
      }))
    })

  } catch (error) {
    console.error('Media upload error:', error)
    res.status(500).json({
      ok: false,
      error: 'Failed to upload media files',
      details: error.message
    })
  }
})

// Test endpoint to check if upload is working
router.get('/test', (req, res) => {
  res.json({
    ok: true,
    message: 'Upload service is running',
    maxFileSize: '100MB',
    maxFiles: 5,
    allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'video/mp4', 'video/webm', 'video/ogg']
  })
})

export default router