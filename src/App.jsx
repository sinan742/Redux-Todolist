import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, deleteTask, editTask } from "./features/todoSlice";
import "./App.css"; 

function App() {
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.todos.tasks);

  const handleAdd = () => {
    if (input.trim() === "") return;
    dispatch(addTask(input));
    setInput("");
  };

  const handleDelete = (id) => {
    dispatch(deleteTask(id));
  };

  const handleEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const handleSaveEdit = () => {
    if (editText.trim() === "") return;
    dispatch(editTask({ id: editId, newText: editText }));
    setEditId(null);
    setEditText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  }

  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    }
  }

  return (
    <div className="app-container">
      <h2 className="app-header">Todo List</h2>

      <div className="input-container">
        <input
          className="task-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter a new task..."
        />
        <button className="btn btn--add" onClick={handleAdd}>Add Task</button>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            {editId === task.id ? (
              <>
                <input
                  className="task-input--edit"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={handleEditKeyDown}
                  autoFocus
                />
                <div className="task-item__actions">
                    <button className="btn btn--save" onClick={handleSaveEdit}>Save</button>
                    <button className="btn btn--cancel" onClick={() => setEditId(null)}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                <span className="task-item__text">{task.text}</span>
                <div className="task-item__actions">
                  <button
                    className="btn btn--edit"
                    onClick={() => handleEdit(task.id, task.text)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn--delete"
                    onClick={() => handleDelete(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

