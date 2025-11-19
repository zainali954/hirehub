import { Post } from '../models/Post.js'
import { User } from '../models/User.js'
import { deleteFromCloudinary, deleteMultipleFromCloudinary } from './cloudinary.service.js'

export const createPost = async (userId, postData) => {
  try {
    const user = await User.findById(userId)
    if (!user) {
      return { success: false, error: 'User not found' }
    }

    const post = new Post({
      author: {
        userId: user._id,
        name: user.fullName,
        role: postData.authorRole || 'Professional',
        avatar: postData.authorAvatar || user.fullName.split(' ').map(n => n[0]).join('')
      },
      type: postData.type || 'update',
      content: postData.content,
      images: postData.images || [],
      tags: postData.tags || []
    })

    await post.save()

    return { 
      success: true, 
      post: {
        ...post.toObject(),
        likesCount: 0,
        commentsCount: 0
      }
    }
  } catch (error) {
    console.error('Create post error:', error)
    return { success: false, error: error.message }
  }
}

export const getPosts = async (filters = {}, currentUserId = null) => {
  try {
    const { page = 1, limit = 10, type, tags, userId } = filters
    const skip = (page - 1) * limit

    const query = {}
    if (type) query.type = type
    if (tags && tags.length > 0) query.tags = { $in: tags }
    if (userId) query['author.userId'] = userId

    const posts = await Post.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean()

    const total = await Post.countDocuments(query)

    // Transform posts to include counts and like status
    const transformedPosts = posts.map(post => {
      const isLiked = currentUserId ? 
        post.likes?.some(like => like.userId.toString() === currentUserId.toString()) : 
        false

      return {
        ...post,
        likesCount: post.likes?.length || 0,
        commentsCount: post.comments?.length || 0,
        isLiked: isLiked
      }
    })

    return {
      success: true,
      posts: transformedPosts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    }
  } catch (error) {
    console.error('Get posts error:', error)
    return { success: false, error: error.message }
  }
}

export const getPostById = async (postId, currentUserId = null) => {
  try {
    const post = await Post.findById(postId).lean()
    
    if (!post) {
      return { success: false, error: 'Post not found' }
    }

    const isLiked = currentUserId ? 
      post.likes?.some(like => like.userId.toString() === currentUserId.toString()) : 
      false

    return {
      success: true,
      post: {
        ...post,
        likesCount: post.likes?.length || 0,
        commentsCount: post.comments?.length || 0,
        isLiked: isLiked
      }
    }
  } catch (error) {
    console.error('Get post error:', error)
    return { success: false, error: error.message }
  }
}

export const likePost = async (postId, userId) => {
  try {
    const post = await Post.findById(postId)
    if (!post) {
      return { success: false, error: 'Post not found' }
    }

    const likeIndex = post.likes.findIndex(like => like.userId.toString() === userId)
    
    if (likeIndex > -1) {
      // Unlike
      post.likes.splice(likeIndex, 1)
    } else {
      // Like
      post.likes.push({ userId })
    }

    await post.save()

    return {
      success: true,
      isLiked: likeIndex === -1,
      likesCount: post.likes.length
    }
  } catch (error) {
    console.error('Like post error:', error)
    return { success: false, error: error.message }
  }
}

export const addComment = async (postId, userId, commentData) => {
  try {
    const user = await User.findById(userId)
    if (!user) {
      return { success: false, error: 'User not found' }
    }

    const post = await Post.findById(postId)
    if (!post) {
      return { success: false, error: 'Post not found' }
    }

    const comment = {
      userId: user._id,
      userName: user.fullName,
      userAvatar: user.fullName.split(' ').map(n => n[0]).join(''),
      content: commentData.content
    }

    post.comments.push(comment)
    await post.save()

    return {
      success: true,
      comment: post.comments[post.comments.length - 1],
      commentsCount: post.comments.length
    }
  } catch (error) {
    console.error('Add comment error:', error)
    return { success: false, error: error.message }
  }
}

// Helper function to extract Cloudinary public ID from URL
const extractPublicIdFromUrl = (url) => {
  try {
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

// Helper function to determine resource type from URL
const getResourceTypeFromUrl = (url) => {
  try {
    if (url.includes('/video/upload/')) return 'video'
    if (url.includes('/image/upload/')) return 'image'
    // Default to image if can't determine
    return 'image'
  } catch (error) {
    return 'image'
  }
}

export const updatePost = async (postId, userId, updateData) => {
  try {
    const post = await Post.findById(postId)
    if (!post) {
      return { success: false, error: 'Post not found' }
    }

    if (post.author.userId.toString() !== userId) {
      return { success: false, error: 'Unauthorized to update this post' }
    }

    // Handle image updates - if new images are provided, clean up old ones
    if (updateData.images && Array.isArray(updateData.images)) {
      const oldImages = post.images || []
      const newImages = updateData.images
      
      // Find images that are being removed
      const removedImages = oldImages.filter(oldImg => !newImages.includes(oldImg))
      
      // Delete removed images from Cloudinary
      if (removedImages.length > 0) {
        try {
          for (const imageUrl of removedImages) {
            const publicId = extractPublicIdFromUrl(imageUrl)
            const resourceType = getResourceTypeFromUrl(imageUrl)
            
            if (publicId) {
              await deleteFromCloudinary(publicId, resourceType)
              console.log(`Deleted Cloudinary asset: ${publicId}`)
            }
          }
        } catch (error) {
          console.error('Error deleting old images from Cloudinary:', error)
          // Continue with update even if Cloudinary cleanup fails
        }
      }
    }

    // Update the post
    const updatedPost = await Post.findByIdAndUpdate(
      postId,
      {
        type: updateData.type || post.type,
        content: updateData.content || post.content,
        images: updateData.images || post.images,
        tags: updateData.tags || post.tags,
        updatedAt: new Date()
      },
      { new: true, runValidators: true }
    ).lean()

    return {
      success: true,
      post: {
        ...updatedPost,
        likesCount: updatedPost.likes?.length || 0,
        commentsCount: updatedPost.comments?.length || 0
      }
    }
  } catch (error) {
    console.error('Update post error:', error)
    return { success: false, error: error.message }
  }
}

export const deletePost = async (postId, userId) => {
  try {
    const post = await Post.findById(postId)
    if (!post) {
      return { success: false, error: 'Post not found' }
    }

    if (post.author.userId.toString() !== userId) {
      return { success: false, error: 'Unauthorized to delete this post' }
    }

    // Delete associated images/videos from Cloudinary before deleting the post
    if (post.images && post.images.length > 0) {
      try {
        const deletePromises = post.images.map(async (imageUrl) => {
          const publicId = extractPublicIdFromUrl(imageUrl)
          const resourceType = getResourceTypeFromUrl(imageUrl)
          
          if (publicId) {
            return deleteFromCloudinary(publicId, resourceType)
          }
          return null
        })

        const results = await Promise.allSettled(deletePromises)
        
        // Log results for debugging
        results.forEach((result, index) => {
          if (result.status === 'fulfilled' && result.value) {
            console.log(`Successfully deleted Cloudinary asset for image ${index + 1}`)
          } else if (result.status === 'rejected') {
            console.error(`Failed to delete Cloudinary asset for image ${index + 1}:`, result.reason)
          }
        })
      } catch (error) {
        console.error('Error deleting images from Cloudinary:', error)
        // Continue with post deletion even if Cloudinary cleanup fails
        // This prevents orphaned posts if Cloudinary is temporarily unavailable
      }
    }

    // Delete the post from database
    await Post.findByIdAndDelete(postId)

    return { success: true, message: 'Post and associated media deleted successfully' }
  } catch (error) {
    console.error('Delete post error:', error)
    return { success: false, error: error.message }
  }
}
