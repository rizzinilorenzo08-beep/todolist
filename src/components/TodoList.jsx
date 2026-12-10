import TodoItem from './TodoItem'

function TodoList({ tasks, onToggle, onElimina }) {
  if (tasks.length === 0) {
    return <p>Nessun task. Aggiungine uno qui sopra.</p>
  }

  return (
    <ul>
      {tasks.map(task => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onElimina={onElimina}
        />
      ))}
    </ul>
  )
}

export default TodoList