import { useState } from "react";
import "./App.css";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

function App() {
  const [input, setInput] = useState("");
  const [editingTodo, setEditingTodo] = useState(null);

  return (
    <>
      <h1 className="pt-8 text-3xl text-center text-white">
        Learn Redux Toolkit
      </h1>

      <AddTodo
        input={input}
        setInput={setInput}
        editingTodo={editingTodo}
        setEditingTodo={setEditingTodo}
      />

      <Todos
        setInput={setInput}
        setEditingTodo={setEditingTodo}
      />
    </>
  );
}

export default App;