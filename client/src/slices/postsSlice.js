import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../services/apiClient'

// Async thunks for API calls
export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async ({ page = 1, limit = 10, type, tags, userId } = {}) => {
    const params = new URLSearchParams()
    if (page) params.append('page', page)
    if (limit) params.append('limit', limit)
    if (type) params.append('type', type)
    if (tags) params.append('tags', tags.join(','))
    if (userId) params.append('userId', userId)

    const response = await api.get(`/api/v1/posts?${params.toString()}`)
    return response.data
  }
)

export const createPost = createAsyncThunk(
  'posts/createPost',
  async (postData) => {
    const response = await api.post('/api/v1/posts', postData)
    return response.data
  }
)

export const likePost = createAsyncThunk(
  'posts/likePost',
  async (postId) => {
    const response = await api.post(`/api/v1/posts/${postId}/like`)
    return { postId, ...response.data }
  }
)

export const addComment = createAsyncThunk(
  'posts/addComment',
  async ({ postId, content }) => {
    const response = await api.post(`/api/v1/posts/${postId}/comment`, { content })
    return { postId, ...response.data }
  }
)

export const updatePost = createAsyncThunk(
  'posts/updatePost',
  async ({ postId, updateData }) => {
    const response = await api.put(`/api/v1/posts/${postId}`, updateData)
    return { postId, ...response.data }
  }
)

export const deletePost = createAsyncThunk(
  'posts/deletePost',
  async (postId) => {
    await api.delete(`/api/v1/posts/${postId}`)
    return postId
  }
)

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    posts: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      limit: 10,
      total: 0,
      pages: 0
    },
    filters: {
      type: null,
      tags: [],
      userId: null
    }
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    clearFilters: (state) => {
      state.filters = {
        type: null,
        tags: [],
        userId: null
      }
    },
    clearError: (state) => {
      state.error = null
    },
    updatePostInList: (state, action) => {
      const { postId, updates } = action.payload
      const postIndex = state.posts.findIndex(post => post._id === postId)
      if (postIndex !== -1) {
        state.posts[postIndex] = { ...state.posts[postIndex], ...updates }
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch posts
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false
        console.log('Posts fetched from server:', action.payload.posts?.length, 'posts')
        state.posts = action.payload.posts
        state.pagination = action.payload.pagination
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      
      // Create post
      .addCase(createPost.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.loading = false
        console.log('Post created successfully:', action.payload.post)
        state.posts.unshift(action.payload.post)
      })
      .addCase(createPost.rejected, (state, action) => {
        state.loading = false
        console.error('Create post failed:', action.error)
        state.error = action.error.message || 'Failed to create post'
      })
      
      // Like post
      .addCase(likePost.fulfilled, (state, action) => {
        const { postId, isLiked, likesCount } = action.payload
        const postIndex = state.posts.findIndex(post => post._id === postId)
        if (postIndex !== -1) {
          state.posts[postIndex].isLiked = isLiked
          state.posts[postIndex].likesCount = likesCount
        }
      })
      
      // Add comment
      .addCase(addComment.fulfilled, (state, action) => {
        const { postId, comment, commentsCount } = action.payload
        const postIndex = state.posts.findIndex(post => post._id === postId)
        if (postIndex !== -1) {
          if (!state.posts[postIndex].comments) {
            state.posts[postIndex].comments = []
          }
          state.posts[postIndex].comments.push(comment)
          state.posts[postIndex].commentsCount = commentsCount
        }
      })
      
      // Update post
      .addCase(updatePost.fulfilled, (state, action) => {
        const { postId, post } = action.payload
        const postIndex = state.posts.findIndex(p => p._id === postId)
        if (postIndex !== -1) {
          state.posts[postIndex] = { ...state.posts[postIndex], ...post }
        }
      })
      
      // Delete post
      .addCase(deletePost.fulfilled, (state, action) => {
        state.posts = state.posts.filter(post => post._id !== action.payload)
      })
  }
})

export const { setFilters, clearFilters, clearError, updatePostInList } = postsSlice.actions
export default postsSlice.reducer