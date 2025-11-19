import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../slices/authSlice'
import userReducer from '../slices/userSlice'
import jobsReducer from '../slices/jobsSlice'
import applicationsReducer from '../slices/applicationsSlice'
import chatReducer from '../slices/chatSlice'
import uiReducer from '../slices/uiSlice'
import postsReducer from '../slices/postsSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    jobs: jobsReducer,
    applications: applicationsReducer,
    chat: chatReducer,
    ui: uiReducer,
    posts: postsReducer
  }
})



