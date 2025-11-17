import { useContext, useState } from "react";
import { TodosContext } from "../context/TodosContext";

function AddTodo() {
  const { addTodo } = useContext(TodosContext)!;
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "16px" }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a task..."
    />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddTodo;