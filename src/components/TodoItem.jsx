function TodoItem({todo, deleteTodo, toggleComplete}){
    return(
        <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
          <input
          type = "checkbox"
          checked = {todo.completed}
          onChange = {() => toggleComplete(todo.id)}
          />
          <span>{todo.text}</span>
          <button onClick = {() => deleteTodo(todo.id)}>Delete</button>
        </div>
    )
}

export default TodoItem;