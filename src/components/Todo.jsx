import todo_icon from '../assets/todo_icon.png'
import Todoitems from './Todoitems'
import { useEffect, useRef, useState } from 'react'

const Todo = () => {
  const [todoList, setTodoList] = useState(
    localStorage.getItem("todos") ? JSON.parse(localStorage.getItem("todos")) : []
  );

  const inputRef = useRef();

  const add = () => {
    const inputText = inputRef.current.value.trim();

    if (inputText === "") {
      return null;
    }

    const newTodo = {
      id: Date.now(),
      text: inputText,
      isComplete: false,
    };
    setTodoList((prev) => [...prev, newTodo]);
    inputRef.current.value = "";
  };

  const deleteTodo = (id) => {
    setTodoList((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const toggle = (id) => {
    setTodoList((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, isComplete: !todo.isComplete } : todo
      )
    );
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList));
  }, [todoList]);

  return (
    <div className="bg-black min-h-screen  w-full flex items-center justify-center">
      <div className="bg-white w-11/12 max-w-md flex flex-col p-7 rounded-xl max-h-[90vh] m-auto">
        
        {/* ------------title------------- */}
        <div className="flex items-center mb-5 gap-2">
          <img className="w-8" src={todo_icon} alt="todo-icon" />
          <h1 className="text-3xl font-semibold">To-Do list</h1>
        </div>

        {/* ------------input box------------- */}
        <div className="flex items-center mb-5 bg-gray-200 rounded-full mr-2" >
          <input
            ref={inputRef}
            className="bg-transparent border-0 outline-none flex-1 h-14 pl-6 pr-2 placeholder:text-slate-600"
            type="text"
            placeholder="Add your task.."
          />
          <button
            onClick={add}
            className="border-none px-2 rounded-4xl sm:rounded-full w-32 h-14 text-white font-medium cursor-pointer bg-black text-wrap"
          >
            ADD +
          </button>
        </div>

        {/* ------------todo-list------------- */}
        <div className="flex-1 overflow-y-auto pr-2">
          {todoList.map((item) => (
            <Todoitems
              key={item.id}
              id={item.id}
              text={item.text}
              isComplete={item.isComplete}
              deleteTodo={deleteTodo}
              toggle={toggle}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Todo;
