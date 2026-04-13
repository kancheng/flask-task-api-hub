export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface Category {
  id: number;
  name: string;
}

export interface Task {
  id: number;
  title: string;
  description: string | null;
  category_id: number | null;
  category_name?: string;
  priority: string;
  status: string;
  due_date: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface TaskStats {
  total: number;
  pending: number;
  in_progress: number;
  completed: number;
}
