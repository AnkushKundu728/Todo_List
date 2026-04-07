import { useState } from "react"
import { useTodo } from "../contexts/TodoContext"

export default function TodoItem({todo}) {
    const [todoMsg, setTodoMsg] = useState(todo.todo)
    const [isTodoEditable, setIsTodoEditable] = useState(false)
    const {updateTodo, removeTodo, toggleComplete} = useTodo();

    const editTodo = () => {
        updateTodo({...todo, todo:todoMsg},todo.id)
        setIsTodoEditable(false)
    }
    const toggleCompleted = () => {
    //console.log(todo.id);
    toggleComplete(todo.id)
  }

    return(
        <div className={`flex border w-full border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"}`}>
            {/* Tooggle Completed or Not */}
            <input 
                type="checkbox" 
                className="cursor-pointer"
                checked={todo.completed}
                onChange={toggleCompleted} // if we directly pass the toggleComplete(todo.id) Function then the function runs instantly thus we have to write it inside a callback.
            />
            {/* The text of the Todo */}
            <input 
                type="text" 
                className={`border outline-none w-full bg-transparent rounded-lg ${isTodoEditable ? "border-black/10 px-2" : "border-transparent"} ${todo.completed ? "line-through" : "" } `}
                value={todoMsg}
                onChange={(e)=>setTodoMsg(e.target.value)}
                readOnly={!isTodoEditable}
            />
            {/* Edit Or Save Todo */}
            <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
                onClick={()=>{
                    if(todo.completed) return 

                    if(isTodoEditable){
                        editTodo();
                    }else {
                        setIsTodoEditable((prev)=>!prev);
                    }
                }}

                disabled = {todo.completed}
            >
                {isTodoEditable ? "📁" : "✏️"}
            </button>
            {/* Delete Todo */}
            <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
                onClick={()=>removeTodo(todo.id)}
            >
                ❌
            </button>
        </div>
    )
}

