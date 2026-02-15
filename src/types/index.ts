export interface User {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Active" | "Inactive";
  created_at: string;
}

export interface UsersPage {
  data: User[];
  total: number;
  page: number;
  totalPages: number;
}
