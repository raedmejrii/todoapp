import { useState, useEffect } from 'react'
import './App.css'

type Todo = {
  id: number
  text: string
  done: boolean
}

function App() {
 const [todos, setTodos] = useState<Todo[]>(() => {
  const saved = localStorage.getItem('todos')
  return saved ? JSON.parse(saved) : []
})
const [input, setInput] = useState('')
useEffect(() => {
  localStorage.setItem('todos', JSON.stringify(todos))
}, [todos])

  const addTodo = () => {
    if (input.trim() === '') return
    setTodos([...todos, { id: Date.now(), text: input, done: false }])
    setInput('')
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
  <div className="container">
    <h1>Todo App</h1>
    <div className="input-row">
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && addTodo()}
        placeholder="Ajouter une tâche..."
      />
      <button onClick={addTodo}>Ajouter</button>
    </div>
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <span
            onClick={() => toggleTodo(todo.id)}
            style={{ textDecoration: todo.done ? 'line-through' : 'none', cursor: 'pointer', color: todo.done ? '#555' : 'white' }}
          >
            {todo.done ? '✓' : '○'} {todo.text}
          </span>
          <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>✕</button>
        </li>
      ))}
    </ul>
    <p>{todos.filter(t => !t.done).length} tâches restantes</p>
  </div>
)
}

export default App