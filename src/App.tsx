import { useState } from 'react'
import { useTodoStore, type Filter } from './store/todoStore'
import { FilterButton } from './components/FilterButton'
import { TodoItem } from './components/TodoItem'
import './App.scss'

function App() {
  const { todos, filter, addTodo, toggleTodo, removeTodo, setFilter } = useTodoStore()
  const [text, setText] = useState('')

  const filtered = todos.filter(t => filter === 'all' ? true : filter === 'done' ? t.done : !t.done)

  const filterNames: Record<Filter, string> = {
    all: 'Все задачи',
    active: 'Активные',
    done: 'Выполненные',
  }

  return (
    <div className="app-container">
      <h1>TaskMaster</h1>

      <div className="input-group">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Введите задачу..."
        />

        <button onClick={() => { if (text.trim()) { addTodo(text); setText('') } }}>
          Добавить
        </button>
      </div>

      <div className="filter-group">
        {(['all', 'active', 'done'] as Filter[]).map(f => (
          <FilterButton key={f} active={filter === f} onClick={() => setFilter(f)}>
            {filterNames[f]}
          </FilterButton>
        ))}
      </div>

      <ul>
        {filtered.map(t => (
          <TodoItem key={t.id} todo={t} onToggle={toggleTodo} onDelete={removeTodo} />
        ))}
      </ul>
    </div>

  )
}

export default App
