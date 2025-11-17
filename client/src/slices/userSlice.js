import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../services/apiClient'

export const fetchUserProfile = createAsyncThunk('user/fetchProfile', async () => {
  const response = await api.get('/api/v1/user/profile')
  return response.data
})

export const updateUserProfile = createAsyncThunk('user/updateProfile', async (profileData) => {
  const response = await api.put('/api/v1/user/profile', profileData)
  return response.data
})

export const uploadResume = createAsyncThunk('user/uploadResume', async (formData) => {
  const response = await api.post('/api/v1/user/resume', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return response.data
})

const userSlice = createSlice({
  name: 'user',
  initialState: {
    profile: null,
    resume: null,
    preferences: {
      jobTypes: [],
      locations: [],
      salaryRange: { min: 0, max: 200000 }
    },
    loading: false,
    error: null
  },
  reducers: {
    setPreferences: (state, action) => {
      state.preferences = { ...state.preferences, ...action.payload }
    },
    clearUserData: (state) => {
      state.profile = null
      state.resume = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.profile = action.payload
        state.loading = false
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.profile = action.payload
      })
      .addCase(uploadResume.fulfilled, (state, action) => {
        state.resume = action.payload
      })
  }
})

export const { setPreferences, clearUserData } = userSlice.actions
export default userSlice.reducer
