import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { editTask, removeTask, toggleTask } from '../store/todoSlice'

export default function Task({ task }) {
  const dispatch = useDispatch()
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.description)

  const saveEdit = () => {
    const trimmed = editText.trim()
    if (trimmed) {
      dispatch(editTask({ id: task.id, description: trimmed }))
    }
    setIsEditing(false)
  }

  const cancelEdit = () => {
    setEditText(task.description)
    setIsEditing(false)
  }

  return (
    <li className={`task ${task.isDone ? 'task--done' : ''}`}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
        aria-label={`Mark "${task.description}" as done`}
      />

      {isEditing ? (
        <div className="task__edit">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') saveEdit()
              if (e.key === 'Escape') cancelEdit()
            }}
            autoFocus
            aria-label="Edit task description"
          />
          <button type="button" onClick={saveEdit}>
            Save
          </button>
          <button type="button" className="btn-ghost" onClick={cancelEdit}>
            Cancel
          </button>
        </div>
      ) : (
        <span className="task__description">{task.description}</span>
      )}

      <div className="task__actions">
        {!isEditing && (
          <button
            type="button"
            className="btn-ghost"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>
        )}
        <button
          type="button"
          className="btn-ghost btn-danger"
          onClick={() => dispatch(removeTask(task.id))}
        >
          Delete
        </button>
      </div>
    </li>
  )
}
