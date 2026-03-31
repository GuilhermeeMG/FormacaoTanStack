export interface Member {
  id: number;
  name: string;
  image: string | null;
  description: string;
  department: { id: number; name: string };
}


export interface Project {
  id: number;
  name: string;
  description: string;
}

export interface PaginatedResponse<T> {
  results: T[];
  count: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface Department {
  id: number;
  name: string;
}

export interface CreateMemberPayload {
  name: string;
  description: string;
  debt: number;
  department_id: number;
}

export interface UpdateMemberPayload {
  name?: string;
  description?: string;
  department_id?: number;
  debt?: number;
}
