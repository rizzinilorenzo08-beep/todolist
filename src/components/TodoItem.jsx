function TodoItem({ task, onToggle, onElimina }) {
  return (
    <li className={task.completed ? "fatto" : ""}>
      <span className="titolo" onClick={() => onToggle(task.id)}>
        {task.title}
      </span>
      <button className="elimina" onClick={() => onElimina(task.id)}>×</button>
    </li>
  )
}

export default TodoItem