import { useDispatch, useSelector } from 'react-redux'
import { setFilter } from '../store/todoSlice'
import Task from './Task'

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'done', label: 'Done' },
]

export default function ListTask() {
  const dispatch = useDispatch()
  const { tasks, filter } = useSelector((state) => state.todo)

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'done') return task.isDone
    if (filter === 'active') return !task.isDone
    return true
  })

  return (
    <section className="list-task">
      <div className="filters" role="group" aria-label="Filter tasks">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={filter === value ? 'filter--active' : ''}
            onClick={() => dispatch(setFilter(value))}
          >
            {label}
          </button>
        ))}
      </div>

      {visibleTasks.length === 0 ? (
        <p className="empty">No tasks here yet.</p>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </ul>
      )}
    </section>
  )
}
