import React from "react";
import { useDispatch } from "react-redux";
import { addTodo, updateTodo } from "../features/todo/todoSlice";

function AddTodo({
  input,
  setInput,
  editingTodo,
  setEditingTodo,
}) {
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    if (editingTodo) {
      dispatch(
        updateTodo({
          id: editingTodo,
          text: input,
        })
      );

      setEditingTodo(null);
    } else {
      dispatch(addTodo(input));
    }

    setInput("");
  };

  return (
    <form
      onSubmit={addTodoHandler}
      className="space-x-3 mt-12 text-center"
    >
      <input
        type="text"
        className="bg-gray-800 rounded border border-gray-700 text-white py-2 px-3"
        placeholder="Enter Todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        type="submit"
        className="bg-indigo-500 text-white px-6 py-2 rounded"
      >
        {editingTodo ? "Update Todo" : "Add Todo"}
      </button>
    </form>
  );
}

export default AddTodo;