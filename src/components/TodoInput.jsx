import { useState } from 'react'
function TodoInput({onAddTodo}){
    const [inputText, setinputText] = useState("")
    return (
        <div className="todo-input"> 
            <input 
            type = "text"
            placeholder = "Enter a Todo" 
            value = {inputText}
            onChange = {e => setinputText(e.target.value)}
            />

            <button onClick = {() => {onAddTodo(inputText)
                setinputText("") }}>Add</button>
        </div>
    )
}
export default TodoInput;