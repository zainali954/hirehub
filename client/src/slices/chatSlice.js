import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../services/apiClient'

export const fetchConversations = createAsyncThunk('chat/fetchConversations', async () => {
  const response = await api.get('/api/v1/messages/conversations')
  return response.data
})

export const fetchMessages = createAsyncThunk('chat/fetchMessages', async (conversationId) => {
  const response = await api.get(`/api/v1/messages/${conversationId}`)
  return response.data
})

export const sendMessage = createAsyncThunk('chat/sendMessage', async ({ conversationId, message }) => {
  const response = await api.post(`/api/v1/messages/${conversationId}`, { message })
  return response.data
})

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    conversations: [],
    activeConversation: null,
    messages: [],
    loading: false,
    error: null
  },
  reducers: {
    setActiveConversation: (state, action) => {
      state.activeConversation = action.payload
    },
    addMessage: (state, action) => {
      state.messages.push(action.payload)
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchConversations.fulfilled, (state, action) => {
        state.conversations = action.payload
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.messages = action.payload
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.messages.push(action.payload)
      })
  }
})

export const { setActiveConversation, addMessage } = chatSlice.actions
export default chatSlice.reducer
