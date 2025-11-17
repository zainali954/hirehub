import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../services/apiClient'

export const fetchApplications = createAsyncThunk('applications/fetch', async () => {
  const response = await api.get('/api/v1/applications')
  return response.data
})

export const submitApplication = createAsyncThunk('applications/submit', async (applicationData) => {
  const response = await api.post('/api/v1/applications', applicationData)
  return response.data
})

export const updateApplicationStatus = createAsyncThunk('applications/updateStatus', async ({ id, status }) => {
  const response = await api.patch(`/api/v1/applications/${id}`, { status })
  return response.data
})

const applicationsSlice = createSlice({
  name: 'applications',
  initialState: {
    applications: [],
    loading: false,
    error: null
  },
  reducers: {
    clearApplications: (state) => {
      state.applications = []
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchApplications.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchApplications.fulfilled, (state, action) => {
        state.applications = action.payload
        state.loading = false
      })
      .addCase(submitApplication.fulfilled, (state, action) => {
        state.applications.push(action.payload)
      })
      .addCase(updateApplicationStatus.fulfilled, (state, action) => {
        const index = state.applications.findIndex(app => app._id === action.payload._id)
        if (index !== -1) {
          state.applications[index] = action.payload
        }
      })
  }
})

export const { clearApplications } = applicationsSlice.actions
export default applicationsSlice.reducer
