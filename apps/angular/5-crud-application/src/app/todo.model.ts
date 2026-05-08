export interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

export interface TodoItem extends Todo {
  loading: boolean;
  error: string | null;
}
