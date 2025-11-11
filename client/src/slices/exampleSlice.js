import { createSlice } from '@reduxjs/toolkit'

const initialState = { greeting: 'Hello from Redux Toolkit' }

const exampleSlice = createSlice({
  name: 'example',
  initialState,
  reducers: {
    setGreeting: (state, action) => {
      state.greeting = action.payload
    }
  }
})

export const { setGreeting } = exampleSlice.actions
export default exampleSlice.reducer



