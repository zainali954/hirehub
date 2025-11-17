import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../services/apiClient'

export const loginUser = createAsyncThunk('auth/login', async (credentials) => {
  const response = await api.post('/api/v1/auth/login', credentials)
  return response.data
})

export const signupUser = createAsyncThunk('auth/signup', async (userData) => {
  const response = await api.post('/api/v1/auth/signup', userData)
  return response.data
})

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  await api.post('/api/v1/auth/logout')
})

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('token') || null,
    isAuthenticated: false,
    loading: false,
    error: null
  },
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user
      state.token = action.payload.token
      state.isAuthenticated = true
      if (action.payload.token) {
        localStorage.setItem('token', action.payload.token)
      }
    },
    clearAuth: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      localStorage.removeItem('token')
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        state.isAuthenticated = true
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.token = null
        state.isAuthenticated = false
      })
  }
})

export const { setCredentials, clearAuth } = authSlice.actions
export default authSlice.reducer
