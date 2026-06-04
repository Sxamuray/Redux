import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from '../store/todoSlice'

export default function AddTask() {
  const [description, setDescription] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = description.trim()
    if (!trimmed) return
    dispatch(addTask({ description: trimmed }))
    setDescription('')
  }

  return (
    <form className="add-task" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs to be done?"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        aria-label="New task description"
      />
      <button type="submit">Add</button>
    </form>
  )
}
