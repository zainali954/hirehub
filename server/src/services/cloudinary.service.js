import cloudinary from '../config/cloudinary.js'
import { Readable } from 'stream'

// Upload a single file to Cloudinary
export const uploadToCloudinary = async (fileBuffer, options = {}) => {
  try {
    const {
      folder = 'hirehub/posts',
      resourceType = 'auto', // 'image', 'video', or 'auto'
      transformation = {},
      publicId = null
    } = options

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: resourceType,
          transformation,
          public_id: publicId,
          // Optimization settings
          quality: 'auto',
          fetch_format: 'auto',
          // Video settings
          video_codec: resourceType === 'video' ? 'auto' : undefined,
          // Security settings
          invalidate: true,
        },
        (error, result) => {
          if (error) {
            console.error('Cloudinary upload error:', error)
            reject(error)
          } else {
            resolve(result)
          }
        }
      )

      // Convert buffer to stream and pipe to Cloudinary
      const bufferStream = new Readable()
      bufferStream.push(fileBuffer)
      bufferStream.push(null)
      bufferStream.pipe(uploadStream)
    })
  } catch (error) {
    console.error('Upload to Cloudinary failed:', error)
    throw error
  }
}

// Upload multiple files to Cloudinary
export const uploadMultipleToCloudinary = async (files) => {
  try {
    const uploadPromises = files.map(async (file) => {
      // Determine resource type based on mimetype
      const resourceType = file.mimetype.startsWith('video/') ? 'video' : 'image'
      
      // Set up transformations based on file type
      const transformation = resourceType === 'image' 
        ? { width: 1200, height: 800, crop: 'limit', quality: 'auto' }
        : { width: 1280, height: 720, crop: 'limit', quality: 'auto' }

      const result = await uploadToCloudinary(file.buffer, {
        resourceType,
        transformation,
        folder: 'hirehub/posts'
      })

      return {
        success: true,
        url: result.secure_url,
        publicId: result.public_id,
        resourceType: result.resource_type,
        format: result.format,
        width: result.width,
        height: result.height,
        bytes: result.bytes,
        originalName: file.originalname,
        mimeType: file.mimetype
      }
    })

    const results = await Promise.all(uploadPromises)
    return results
  } catch (error) {
    console.error('Multiple upload to Cloudinary failed:', error)
    throw error
  }
}

// Delete a file from Cloudinary
export const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
      invalidate: true
    })
    
    return {
      success: result.result === 'ok',
      result: result.result
    }
  } catch (error) {
    console.error('Delete from Cloudinary failed:', error)
    throw error
  }
}

// Delete multiple files from Cloudinary
export const deleteMultipleFromCloudinary = async (publicIds, resourceType = 'image') => {
  try {
    const result = await cloudinary.api.delete_resources(publicIds, {
      resource_type: resourceType,
      invalidate: true
    })
    
    return {
      success: true,
      deleted: result.deleted,
      deletedCounts: result.deleted_counts
    }
  } catch (error) {
    console.error('Multiple delete from Cloudinary failed:', error)
    throw error
  }
}

export default {
  uploadToCloudinary,
  uploadMultipleToCloudinary,
  deleteFromCloudinary,
  deleteMultipleFromCloudinary
}