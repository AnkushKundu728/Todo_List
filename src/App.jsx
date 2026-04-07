import { useEffect, useState } from 'react'
import './App.css'
import { TodoProvider } from './contexts/TodoContext';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import SuccessMsg from './components/SuccessMsg';

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) =>{
    // If you call it like this:
    // addTodo({
    //   todo: "Todo msg",
    //   completed: false
    // });
    //  Then output will be:
    // {
    //   "id": 1710000000000,
    //   "todo": "Todo msg",
    //   "completed": false
    // }
    setTodos((prev)=>[{id: Date.now(), ...todo}, ...prev]) // by taking prev we will have the access to the previous array and we can thus update the previous array by adding a new todo.
  }
  const updateTodo = (todo, id) =>{
    setTodos((prev)=> prev.map((prevTodo)=>(prevTodo.id === id ? todo : prevTodo)))
  }
  const removeTodo = (id) =>{
    setTodos((prev)=> prev.filter((prevTodo)=>(prevTodo.id !== id)))
  }
  const toggleComplete = (id) =>{
    // dont do this prevTodo.completed = !prevTodo.completed, Because this mutates the existing object, which is not recommended in React. Thus return a new Object
    setTodos((prev)=> prev.map((prevTodo)=>(prevTodo.id ===id ? {...prevTodo, completed : !prevTodo.completed} : prevTodo)))
  }
  const clearAllTodos = () =>{
    setTodos([]) // Empty all the todo
  }
  
  // STORING AND FETCHING LOCAL STORAGE
  useEffect(()=>{  // THIS FETCHES THE PREVIOUSLY STORED TODOS FROM THE LOCAL STORAGE.
    const todoes = JSON.parse(localStorage.getItem("todos"))  // we are storing in Local Storage because we may have tasks that are stored earlier because we want to save our task so for the storing we use localStorage of system or we can say browser. We need to convert it to json because everything in localStorage is stored in string format. 
    if(todoes && todoes.length > 0){
      setTodos(todoes)
    }
  },[])
  useEffect(()=>{  // THIS STORES IN LOCAL STORAGE
    localStorage.setItem("todos",JSON.stringify(todos))
  },[todos])

  return (
    <>
    <TodoProvider value={{todos, addTodo, updateTodo, removeTodo, toggleComplete, clearAllTodos}}>

      <div className='bg-[#172842] min-h-screen py-8'>
        <div className='w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white'>
          <h1 className='text-2xl font-bold text-center mb-8 mt-2'>Mange Your Todos</h1>
          <div className='mb-4'>
            <TodoForm />
          </div>
          <div className='flex flex-wrap gap-y-3'>
            {todos.map((todo)=>(
              <div key={todo.id} className='w-full'>
                <TodoItem todo={todo}/>
              </div>
            ))}
          </div>
        </div>
      </div>
      <SuccessMsg />
    </TodoProvider>
    </>
  )
}

export default App
