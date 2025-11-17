import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../services/apiClient'

export const fetchJobs = createAsyncThunk('jobs/fetchJobs', async (filters = {}) => {
  const response = await api.get('/api/v1/jobs', { params: filters })
  return response.data
})

export const fetchJobById = createAsyncThunk('jobs/fetchJobById', async (jobId) => {
  const response = await api.get(`/api/v1/jobs/${jobId}`)
  return response.data
})

export const toggleSaveJob = createAsyncThunk('jobs/toggleSave', async (jobId) => {
  const response = await api.post(`/api/v1/jobs/${jobId}/save`)
  return response.data
})

const jobsSlice = createSlice({
  name: 'jobs',
  initialState: {
    jobs: [],
    savedJobs: [],
    selectedJob: null,
    filters: {
      location: '',
      jobType: '',
      experience: '',
      company: '',
      salaryRange: { min: 0, max: 200000 }
    },
    loading: false,
    error: null
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    clearFilters: (state) => {
      state.filters = {
        location: '',
        jobType: '',
        experience: '',
        company: '',
        salaryRange: { min: 0, max: 200000 }
      }
    },
    setSelectedJob: (state, action) => {
      state.selectedJob = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.jobs = action.payload
        state.loading = false
      })
      .addCase(fetchJobById.fulfilled, (state, action) => {
        state.selectedJob = action.payload
      })
      .addCase(toggleSaveJob.fulfilled, (state, action) => {
        const jobId = action.payload.jobId
        const index = state.savedJobs.indexOf(jobId)
        if (index > -1) {
          state.savedJobs.splice(index, 1)
        } else {
          state.savedJobs.push(jobId)
        }
      })
  }
})

export const { setFilters, clearFilters, setSelectedJob } = jobsSlice.actions
export default jobsSlice.reducer
