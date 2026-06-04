import AddTask from './components/AddTask'
import ListTask from './components/ListTask'

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>ToDo</h1>
        <p>Redux global state</p>
      </header>
      <main>
        <AddTask />
        <ListTask />
      </main>
    </div>
  )
}
