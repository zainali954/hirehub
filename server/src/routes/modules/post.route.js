import { Router } from 'express'
import { authenticate, optionalAuthenticate } from '../../middleware/auth.middleware.js'
import {
  createPost,
  getPosts,
  getPostById,
  likePost,
  addComment,
  updatePost,
  deletePost
} from '../../services/post.service.js'

const router = Router()

// Get all posts (with optional filters)
router.get('/', optionalAuthenticate, async (req, res) => {
  try {
    const { page, limit, type, tags, userId } = req.query
    
    const filters = {
      page: parseInt(page) || 1,
      limit: parseInt(limit) || 10,
      type,
      tags: tags ? tags.split(',') : undefined,
      userId
    }

    // Get current user ID from auth middleware if available
    const currentUserId = req.user?.userId || null

    const result = await getPosts(filters, currentUserId)
    
    if (!result.success) {
      return res.status(400).json({ ok: false, error: result.error })
    }

    res.json({
      ok: true,
      posts: result.posts,
      pagination: result.pagination
    })
  } catch (error) {
    console.error('Get posts error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// Get single post by ID
router.get('/:postId', optionalAuthenticate, async (req, res) => {
  try {
    const { postId } = req.params
    const currentUserId = req.user?.userId || null
    
    const result = await getPostById(postId, currentUserId)
    
    if (!result.success) {
      return res.status(404).json({ ok: false, error: result.error })
    }

    res.json({
      ok: true,
      post: result.post
    })
  } catch (error) {
    console.error('Get post error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// Create new post (authenticated)
router.post('/', authenticate, async (req, res) => {
  try {
    const { type, content, images, tags, authorRole, authorAvatar } = req.body

    if (!content) {
      return res.status(400).json({ ok: false, error: 'Content is required' })
    }

    const result = await createPost(req.user.userId, {
      type,
      content,
      images,
      tags,
      authorRole,
      authorAvatar
    })

    if (!result.success) {
      return res.status(400).json({ ok: false, error: result.error })
    }

    res.status(201).json({
      ok: true,
      message: 'Post created successfully',
      post: result.post
    })
  } catch (error) {
    console.error('Create post error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// Like/Unlike post (authenticated)
router.post('/:postId/like', authenticate, async (req, res) => {
  try {
    const { postId } = req.params
    const result = await likePost(postId, req.user.userId)

    if (!result.success) {
      return res.status(400).json({ ok: false, error: result.error })
    }

    res.json({
      ok: true,
      isLiked: result.isLiked,
      likesCount: result.likesCount
    })
  } catch (error) {
    console.error('Like post error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// Add comment to post (authenticated)
router.post('/:postId/comment', authenticate, async (req, res) => {
  try {
    const { postId } = req.params
    const { content } = req.body

    if (!content) {
      return res.status(400).json({ ok: false, error: 'Comment content is required' })
    }

    const result = await addComment(postId, req.user.userId, { content })

    if (!result.success) {
      return res.status(400).json({ ok: false, error: result.error })
    }

    res.status(201).json({
      ok: true,
      message: 'Comment added successfully',
      comment: result.comment,
      commentsCount: result.commentsCount
    })
  } catch (error) {
    console.error('Add comment error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// Update post (authenticated)
router.put('/:postId', authenticate, async (req, res) => {
  try {
    const { postId } = req.params
    const { type, content, images, tags } = req.body

    if (!content) {
      return res.status(400).json({ ok: false, error: 'Content is required' })
    }

    const result = await updatePost(postId, req.user.userId, {
      type,
      content,
      images,
      tags
    })

    if (!result.success) {
      return res.status(400).json({ ok: false, error: result.error })
    }

    res.json({
      ok: true,
      message: 'Post updated successfully',
      post: result.post
    })
  } catch (error) {
    console.error('Update post error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

// Delete post (authenticated)
router.delete('/:postId', authenticate, async (req, res) => {
  try {
    const { postId } = req.params
    const result = await deletePost(postId, req.user.userId)

    if (!result.success) {
      return res.status(400).json({ ok: false, error: result.error })
    }

    res.json({
      ok: true,
      message: result.message
    })
  } catch (error) {
    console.error('Delete post error:', error)
    res.status(500).json({ ok: false, error: 'Internal server error' })
  }
})

export default router
