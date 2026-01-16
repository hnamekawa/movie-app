import React from "react";
import { TodoItem }  from "../types/Todo";

interface Props {
  todos: Todo[];               // ToDo list to display
  onEdit: (todo: Todo) => void;// edit button clicked
  onDelete: (id: number) => void;// delete button clicked
}

const TodoList: React.FC<Props> = ({ todos, onEdit, onDelete }) => {
  return (
    <table border={1}>
      <thead>
        <tr>
          <th>ID</th>
          <th>title</th>
          <th>status</th>
          <th>person</th>
          <th>priority</th>
          <th>operation</th>
        </tr>
      </thead>

      <tbody>
        {todos.map((t) => (
          <tr key={t.id}>
            <td>{t.id}</td>
            <td>{t.title}</td>
            <td>{t.status}</td>
            <td>{t.assignee}</td>
            <td>{t.priority}</td>

            <td>
              {/* edit button */}
              <button onClick={() => onEdit(t)}>edit</button>

              {/* delete button */}
              <button onClick={() => onDelete(t.id)}>delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TodoList;
