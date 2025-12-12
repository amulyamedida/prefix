import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    // load from localStorage if present
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    if (editId !== null) {
      // commit edit
      setTodos((prev) =>
        prev.map((t) => (t.id === editId ? { ...t, text: trimmed } : t))
      );
      setEditId(null);
    } else {
      const newTodo = {
        id: Date.now(),
        text: trimmed,
        done: false,
      };
      setTodos((prev) => [newTodo, ...prev]);
    }
    setInput("");
  };

  const toggleDone = (id) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const startEdit = (id) => {
    const t = todos.find((x) => x.id === id);
    if (!t) return;
    setEditId(id);
    setInput(t.text);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTodo();
    if (e.key === "Escape") {
      setInput("");
      setEditId(null);
    }
  };

  const clearAll = () => {
    if (!todos.length) return;
    if (window.confirm("Clear all todos?")) setTodos([]);
  };

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">Todo List</h1>

        <div className="input-row">
          <input
            type="text"
            placeholder="Add a new todo..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="todo-input"
          />
          <button onClick={addTodo} className="btn add-btn">
            {editId !== null ? "Update" : "Add"}
          </button>
        </div>

        <div className="controls">
          <button onClick={clearAll} className="btn danger small">
            Clear All
          </button>
          <span className="count">{todos.length} item(s)</span>
        </div>

        <ul className="todo-list">
          {todos.length === 0 && <li className="empty">No todos — add one!</li>}
          {todos.map((t) => (
            <li key={t.id} className={`todo-item ${t.done ? "done" : ""}`}>
              <label>
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => toggleDone(t.id)}
                />
                <span className="todo-text">{t.text}</span>
              </label>

              <div className="actions">
                <button onClick={() => startEdit(t.id)} className="btn small">
                  Edit
                </button>
                <button onClick={() => removeTodo(t.id)} className="btn small danger">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <footer className="footer">
        Built with React • Press <kbd>Enter</kbd> to add • <kbd>Esc</kbd> to cancel edit
      </footer>
    </div>
  );
}

export default App;
