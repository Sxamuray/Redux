import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  tasks: [],
  filter: 'all',
}

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({
        id: crypto.randomUUID(),
        description: action.payload.description,
        isDone: false,
      })
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload)
      if (task) task.isDone = !task.isDone
    },
    editTask: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload.id)
      if (task) task.description = action.payload.description
    },
    removeTask: (state, action) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload)
    },
    setFilter: (state, action) => {
      state.filter = action.payload
    },
  },
})

export const { addTask, toggleTask, editTask, removeTask, setFilter } =
  todoSlice.actions
export default todoSlice.reducer
