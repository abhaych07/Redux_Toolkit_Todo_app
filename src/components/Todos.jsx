import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo } from "../features/todo/todoSlice";

function Todos({ setInput, setEditingTodo }) {
  const todos = useSelector((state) => state.todos);

  const dispatch = useDispatch();

  return (
    <>
      <div className="text-center text-2xl font-bold mb-4 mt-8">
        Todos
      </div>

      <ul className="list-none w-1/2 mx-auto">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded"
          >
            <div className="text-white">
              {todo.text}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setInput(todo.text);
                  setEditingTodo(todo.id);
                }}
                className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
              >
                Update
              </button>

              <button
                onClick={() => dispatch(removeTodo(todo.id))}
                className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Todos;