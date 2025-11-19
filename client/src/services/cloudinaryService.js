// Cloudinary Upload Service
const CLOUDINARY_CLOUD_NAME = 'ddfdciz9u' // Your cloud name from .env
const CLOUDINARY_UPLOAD_PRESET = 'hirehub_posts' // Upload preset (needs to be created in Cloudinary dashboard)

export const uploadToCloudinary = async (file, resourceType = 'image') => {
  try {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET)
    formData.append('cloud_name', CLOUDINARY_CLOUD_NAME)
    
    if (resourceType === 'video') {
      formData.append('resource_type', 'video')
    }

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`,
      {
        method: 'POST',
        body: formData
      }
    )

    const data = await response.json()

    if (!response.ok) {
      // Handle specific Cloudinary errors
      if (data.error && data.error.message) {
        if (data.error.message.includes('Upload preset')) {
          throw new Error(`Upload preset '${CLOUDINARY_UPLOAD_PRESET}' not found. Please create it in your Cloudinary dashboard.`)
        }
        throw new Error(`Cloudinary error: ${data.error.message}`)
      }
      throw new Error(`Upload failed: ${response.statusText}`)
    }
    
    return {
      success: true,
      url: data.secure_url,
      publicId: data.public_id,
      resourceType: data.resource_type,
      format: data.format,
      width: data.width,
      height: data.height,
      bytes: data.bytes
    }
  } catch (error) {
    console.error('Cloudinary upload error:', error)
    return {
      success: false,
      error: error.message
    }
  }
}

export const uploadMultipleToCloudinary = async (files, onProgress) => {
  const results = []
  
  for (let i = 0; i < files.length; i++) {
    const file = files[i]
    
    // Determine resource type based on file type
    const resourceType = file.type.startsWith('video/') ? 'video' : 'image'
    
    try {
      const result = await uploadToCloudinary(file, resourceType)
      results.push(result)
      
      // Call progress callback if provided
      if (onProgress) {
        onProgress(i + 1, files.length, result)
      }
    } catch (error) {
      results.push({
        success: false,
        error: error.message,
        fileName: file.name
      })
    }
  }
  
  return results
}

export const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  try {
    // Note: Deletion requires server-side implementation for security
    // This is a placeholder for the client-side interface
    console.warn('Cloudinary deletion should be implemented on the server side')
    return { success: false, error: 'Deletion not implemented on client side' }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Utility functions
export const getOptimizedImageUrl = (url, options = {}) => {
  if (!url || !url.includes('cloudinary.com')) return url
  
  const {
    width = 800,
    height = 600,
    quality = 'auto',
    format = 'auto'
  } = options
  
  // Insert transformation parameters into Cloudinary URL
  const transformations = `w_${width},h_${height},c_fill,q_${quality},f_${format}`
  return url.replace('/upload/', `/upload/${transformations}/`)
}

export const getVideoThumbnail = (videoUrl, options = {}) => {
  if (!videoUrl || !videoUrl.includes('cloudinary.com')) return null
  
  const {
    width = 400,
    height = 300,
    quality = 'auto'
  } = options
  
  // Generate thumbnail from video
  const transformations = `w_${width},h_${height},c_fill,q_${quality},so_2.0`
  return videoUrl.replace('/video/upload/', `/video/upload/${transformations}/`).replace(/\.[^.]+$/, '.jpg')
}

export default {
  uploadToCloudinary,
  uploadMultipleToCloudinary,
  deleteFromCloudinary,
  getOptimizedImageUrl,
  getVideoThumbnail
}