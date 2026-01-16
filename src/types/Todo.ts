// status of ToDo 
export type TodoStatus = "Open" | "InProgress" | "Closed";

// ToDo interface type
export interface Todo {
  id: number;        // ToDo ID ( unique )
  title: string;     // title
  status: TodoStatus;// status
  assignee: string;  // person
  priority: number;  // priority
}

// TodoIten class implements ToDo interface
export class TodoItem implements Todo {
  id: number;
  title: string;
  status: TodoStatus;
  assignee: string;
  priority: number;

  constructor(
    id: number,
    title: string,
    status: TodoStatus,
    assignee: string,
    priority: number
  ) {
    this.id = id;
    this.title = title;
    this.status = status;
    this.assignee = assignee;
    this.priority = priority;
  }

  // example method to update status
  updateStatus(newStatus: TodoStatus) {
    this.status = newStatus;
  }
}