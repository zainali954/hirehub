import api from './apiClient'

export const postsService = {
  // Get all posts with optional filters
  getPosts: async (filters = {}) => {
    const params = new URLSearchParams()
    
    if (filters.page) params.append('page', filters.page)
    if (filters.limit) params.append('limit', filters.limit)
    if (filters.type) params.append('type', filters.type)
    if (filters.tags && filters.tags.length > 0) {
      params.append('tags', filters.tags.join(','))
    }
    if (filters.userId) params.append('userId', filters.userId)

    const response = await api.get(`/api/v1/posts?${params.toString()}`)
    return response.data
  },

  // Get single post by ID
  getPostById: async (postId) => {
    const response = await api.get(`/api/v1/posts/${postId}`)
    return response.data
  },

  // Create new post
  createPost: async (postData) => {
    const response = await api.post('/api/v1/posts', postData)
    return response.data
  },

  // Like/Unlike post
  likePost: async (postId) => {
    const response = await api.post(`/api/v1/posts/${postId}/like`)
    return response.data
  },

  // Add comment to post
  addComment: async (postId, content) => {
    const response = await api.post(`/api/v1/posts/${postId}/comment`, { content })
    return response.data
  },

  // Update post
  updatePost: async (postId, updateData) => {
    const response = await api.put(`/api/v1/posts/${postId}`, updateData)
    return response.data
  },

  // Delete post
  deletePost: async (postId) => {
    const response = await api.delete(`/api/v1/posts/${postId}`)
    return response.data
  }
}

export default postsService