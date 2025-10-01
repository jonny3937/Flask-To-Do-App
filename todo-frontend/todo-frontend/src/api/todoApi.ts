// src/api/todoApi.ts
import axios from "axios";

// Flask backend base URL
const API_URL = "http://127.0.0.1:5000";

export const getTasks = async () => {
  const res = await axios.get(`${API_URL}/tasks`);
  return res.data;
};

export const addTask = async (title: string) => {
  const res = await axios.post(`${API_URL}/tasks`, { title });
  return res.data;
};

export const markTaskDone = async (id: number) => {
  const res = await axios.put(`${API_URL}/tasks/${id}`);
  return res.data;
};
