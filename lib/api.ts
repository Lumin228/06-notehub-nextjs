import axios from "axios";

export type Note = {
  id: number;
  title: string;
  content: string;
  categoryId?: string | null;
  userId?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type NoteListResponse = {
  notes: Note[];
  total: number;
};

const api = axios.create({
  baseURL: 'https://next-docs-api.onrender.com',
});

export const getNotes = async () => {
  const res = await api.get<NoteListResponse>("/notes");
  return res.data;
};
