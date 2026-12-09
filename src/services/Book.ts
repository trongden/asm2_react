import axios from "axios";

export interface IBook {
  id: number;
  name: string;
  type: string;
  checkin: string;
  checkout: string;
  status: string;
}

const API_URL = "http://localhost:3000";

const createBook = async (book: Omit<IBook, "id">): Promise<IBook> => {
  const { data } = await axios.post<IBook>(`${API_URL}/books`, book);
  return data;
};

const fetchBookById = async (id: number): Promise<IBook> => {
  const { data } = await axios.get<IBook>(`${API_URL}/books/${id}`);
  return data;
};

const updateBook = async (id: number, book: Omit<IBook, "id">): Promise<IBook> => {
  const { data } = await axios.put<IBook>(`${API_URL}/books/${id}`, book);
  return data;
};

const deleteBook = async (id: number): Promise<IBook> => {
  const { data } = await axios.delete<IBook>(`${API_URL}/books/${id}`);
  return data;
};

// Kept as an alias for existing list components.
const deleteBooks = deleteBook;

const fetchBooks = async (): Promise<IBook[]> => {
  const { data } = await axios.get<IBook[]>(`${API_URL}/books`);
  return data;
};

export const BookService = { createBook, fetchBookById, updateBook, fetchBooks, deleteBook, deleteBooks };
