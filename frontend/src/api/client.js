import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

export const fetchPosts = async (params = { limit: 20, offset: 0 }) => {
  const response = await client.get("/api/posts", { params });
  return response.data;
};

export const fetchPost = async (id) => {
  const response = await client.get(`/api/posts/${id}`);
  return response.data;
};

export const createPost = async (payload) => {
  const response = await client.post("/api/posts", payload);
  return response.data;
};

export const updatePost = async (id, payload) => {
  const response = await client.put(`/api/posts/${id}`, payload);
  return response.data;
};

export const deletePost = async (id) => {
  await client.delete(`/api/posts/${id}`);
};

export default client;


