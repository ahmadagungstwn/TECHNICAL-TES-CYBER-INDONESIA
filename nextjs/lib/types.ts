export type Post = {
  id: number;
  title: string;
  content: string;
  author: { id: number; name: string };
  created_at: string;
  updated_at: string;
  can_manage: boolean;
};

export type PostPage = {
  data: Post[];
  meta: { current_page: number; last_page: number; per_page: number; total: number };
};

export type FormState = {
  message?: string;
  errors?: Record<string, string[]>;
};
