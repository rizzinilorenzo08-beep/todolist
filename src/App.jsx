import { useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

const CHIAVE = "todo-tasks"

function caricaStato() {
  const testo = localStorage.getItem(CHIAVE)
  if (testo === null) return []
  return JSON.parse(testo)
}

function salvaStato(tasks) {
  localStorage.setItem(CHIAVE, JSON.stringify(tasks))
}

function App() {
  const [tasks, setTasks] = useState(caricaStato)

  function aggiorna(nuoviTasks) {
    setTasks(nuoviTasks)
    salvaStato(nuoviTasks)
  }

  function aggiungiTask(title) {
    aggiorna([...tasks, { id: Date.now(), title: title, completed: false }])
  }

  function toggleTask(id) {
    aggiorna(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ))
  }

  function eliminaTask(id) {
    aggiorna(tasks.filter(t => t.id !== id))
  }

  const completati = tasks.filter(t => t.completed).length

  return (
    <main>
      <h1>I miei task</h1>
      <TodoInput onAggiungi={aggiungiTask} />
      <TodoList tasks={tasks} onToggle={toggleTask} onElimina={eliminaTask} />
      <p id="info">Totali: {tasks.length} · Completati: {completati}</p>
    </main>
  )
}

export default App