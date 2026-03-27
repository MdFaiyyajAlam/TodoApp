import { useState } from "react";
import "./Todo.css";

function Todo() {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTodo.trim() === "") return;
    setTodos([...todos, { text: newTodo, completed: false }]);
    setNewTodo("");
  };

  const handleToggle = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const handleDelete = (index) => {
    setTodos(todos.filter((_, todoIndex) => todoIndex !== index));
  };

  return (
    <section className="todo-shell">
      <div className="todo-card">
        <h1>✨ Todo App</h1>
        <p className="todo-subtitle">Plan your day and stay focused.</p>

        <form className="todo-form" onSubmit={handleSubmit}>
          <input
            className="todo-input"
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new todo"
          />
          <button className="add-btn" type="submit">
            Add
          </button>
        </form>

        <ul className="todo-list">
          {todos.length === 0 ? (
            <li className="empty-state">No tasks yet. Add your first todo 🚀</li>
          ) : (
            todos.map((todo, index) => (
              <li key={index} className="todo-item">
                <span
                  className={`todo-text ${todo.completed ? "completed" : ""}`}
                  onClick={() => handleToggle(index)}
                >
                  {todo.text}
                </span>

                <div className="todo-actions">
                  <button
                    className="action-btn complete-btn"
                    type="button"
                    onClick={() => handleToggle(index)}
                  >
                    {todo.completed ? "Undo" : "Done"}
                  </button>
                  <button
                    className="action-btn delete-btn"
                    type="button"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </section>
  );
}

export default Todo;
