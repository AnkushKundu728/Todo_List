import { useState, useEffect } from "react";
import { useTodo } from "../contexts/TodoContext"

export default function SuccessMsg() {
    const [allDone, setAllDone] = useState(false)
    const {todos, clearAllTodos} = useTodo()
    
    // Display Success Msg
    useEffect(()=>{
        const isDone = todos.length > 0 && todos.every(t => t.completed);
        setAllDone(isDone)
    },[todos])

    const clearAllTasks = () =>{
        clearAllTodos();
    }


    if(!allDone) return null;
    return (
        <>
            <div className="fixed inset-0 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-2xl shadow-xl p-6 text-center w-80">
                <div className="text-4xl mb-2">✅</div>
                <h2 className="text-xl font-bold text-gray-800">
                ALL SET FOR THE DAY
                </h2>
                <p className="text-gray-500 mt-2">
                Great job! 🎉
                </p>
                <div className="flex flex-col">
                    <button
                    onClick={() => setAllDone(false)}
                    className="mt-4 px-4 py-2 cursor-pointer bg-green-500 text-white rounded-lg hover:bg-gray-400 transition"
                    >
                    Close
                    </button>
                    <button
                    onClick={clearAllTasks}
                    className="mt-4 px-4 py-2 cursor-pointer bg-green-500 text-white rounded-lg hover:bg-red-500 transition"
                    >
                        Clear All Tasks
                    </button>
                </div>
            </div>
            </div>
        </>
    )
}