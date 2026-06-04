# Redux ToDo

A simple ToDo app using **Redux** for global state.

## Features

- Add tasks (`id`, `description`, `isDone`)
- Filter: All / Active (not done) / Done
- Edit and delete tasks
- Toggle complete with checkbox

## Components

| Component | Role |
|-----------|------|
| `AddTask` | Form to add a new todo |
| `ListTask` | Filters + list of tasks |
| `Task` | Single task (toggle, edit, delete) |

## Run

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Redux structure

- `src/store/todoSlice.js` — actions & reducer (`addTask`, `editTask`, `toggleTask`, `removeTask`, `setFilter`)
- `src/store/store.js` — Redux store
- Components use `useSelector` and `useDispatch` from `react-redux`
