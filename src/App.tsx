import React, { useState } from "react";
import { TodoItem }  from "./types/Todo";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Pagination from "./components/Pagination";

const App: React.FC = () => {
  // ToDo list
  const [todos, setTodos] = useState<Todo[]>([]);

  // editing ToDo
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  // message display
  const [message, setMessage] = useState("");

  // keyword search
  const [keyword, setKeyword] = useState("");

  // current page number
  const [page, setPage] = useState(1);

  const ITEMS_PER_PAGE = 10;

  // keyword search titile or person in charge
  const filteredTodos = todos.filter((t) =>
    t.title.includes(keyword) || t.assignee.includes(keyword)
  );

  // total page number
  const totalPages = Math.ceil(filteredTodos.length / ITEMS_PER_PAGE);

  // pagination by 10 Todos
  const paginatedTodos = filteredTodos.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  // insert or update
  const handleCreateOrUpdate = (data: Omit<Todo, "id">) => {
    if (editingTodo) {
      // update
      setTodos((prev) =>
        prev.map((t) =>
          t.id === editingTodo.id ? { ...t, ...data } : t
        )
      );
      setMessage("updated");
      setEditingTodo(null);
    } else {
      // insert
      const newTodo: Todo = {
        id: Date.now(), // generate unique ID
        ...data,
      };
      setTodos((prev) => [...prev, newTodo]);
      setMessage("added");
    }
  };

  // delete
  const handleDelete = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
    setMessage("deleted");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>ToDo list</h2>

      {/* keyword search */}
      <input
        placeholder="keyword search"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      {/* form to insert or update */}
      <TodoForm onSubmit={handleCreateOrUpdate} editingTodo={editingTodo} />

      {/* message display */}
      {message && <p style={{ color: "green" }}>{message}</p>}

      {/* ToDo list */}
      <TodoList
        todos={paginatedTodos}
        onEdit={(t) => setEditingTodo(t)}
        onDelete={handleDelete}
      />

      {/* pagination */}
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onChange={setPage}
      />
    </div>
  );
};

export default App;
