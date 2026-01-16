import React, { useState, useEffect } from "react";
import { TodoItem }  from "../types/Todo";

interface Props {
  onSubmit: (todo: Omit<Todo, "id">) => void; // pass data to parent
  editingTodo?: Todo | null;                  // editing ToDo
}

const TodoForm: React.FC<Props> = ({ onSubmit, editingTodo }) => {
  // state management of input form
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<Todo["status"]>("Open");
  const [assignee, setAssignee] = useState("");
  const [priority, setPriority] = useState(1);

  // if editing mode set ToDo data to form
  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setStatus(editingTodo.status);
      setAssignee(editingTodo.assignee);
      setPriority(editingTodo.priority);
    }
  }, [editingTodo]);

  // insert or update button click process
  const handleSubmit = () => {
    onSubmit({ title, status, assignee, priority });

    // init form
    setTitle("");
    setStatus("Open");
    setAssignee("");
    setPriority(1);
  };

  return (
    <div>
      <h3>{editingTodo ? "ToDo update" : "new ToDo"}</h3>

      {/* input title */}
      <input
        placeholder="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* select status */}
      <select value={status} onChange={(e) => setStatus(e.target.value as any)}>
        <option value="Open">Open</option>
        <option value="InProgress">In Progress</option>
        <option value="Closed">Closed</option>
      </select>

      {/* input person in charge */}
      <input
        placeholder="person"
        value={assignee}
        onChange={(e) => setAssignee(e.target.value)}
      />

      {/* input priority */}
      <input
        type="number"
        min={1}
        max={5}
        value={priority}
        onChange={(e) => setPriority(Number(e.target.value))}
      />

      {/* input or update button */}
      <button onClick={handleSubmit}>
        {editingTodo ? "update" : "insert"}
      </button>
    </div>
  );
};

export default TodoForm;
