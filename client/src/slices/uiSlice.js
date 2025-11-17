import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    modals: {
      applicationModal: false,
      jobDetailDrawer: false,
      profileEditModal: false,
      resumeViewerModal: false,
      newPostModal: false,
      askRecruiterModal: false,
      uploadResumeModal: false
    },
    toasts: [],
    drawerState: {
      isOpen: false,
      content: null
    }
  },
  reducers: {
    openModal: (state, action) => {
      state.modals[action.payload] = true
    },
    closeModal: (state, action) => {
      state.modals[action.payload] = false
    },
    toggleDrawer: (state, action) => {
      state.drawerState.isOpen = !state.drawerState.isOpen
      state.drawerState.content = action.payload || null
    },
    closeDrawer: (state) => {
      state.drawerState.isOpen = false
      state.drawerState.content = null
    },
    addToast: (state, action) => {
      state.toasts.push({ id: Date.now(), ...action.payload })
    },
    removeToast: (state, action) => {
      state.toasts = state.toasts.filter(toast => toast.id !== action.payload)
    }
  }
})

export const { openModal, closeModal, toggleDrawer, closeDrawer, addToast, removeToast } = uiSlice.actions
export default uiSlice.reducer
