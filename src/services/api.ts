// src/services/api.ts

import axios, { AxiosInstance } from 'axios';


// Configure the base URL for your API.
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:9002';

const createAuthenticatedApi = (): AxiosInstance => {
  const username = localStorage.getItem('username');
  const password = localStorage.getItem('password');

  if (!username || !password) {
    throw new Error('Authentication credentials not found in localStorage.');
  }

  const basicAuth = `Basic ${btoa(`${username}:${password}`)}`;

  return axios.create({
    baseURL: `${API_BASE}/api`,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': basicAuth,
    },
  });
};

// 🔐 Login
export const loginUser = (username: string, password: string) => {
  const api = axios.create({ baseURL: `${API_BASE}/api` });
  return api.post('/login', { username, password });
};

// tickets
export const createTicket = (data: {
  name: string;
  email: string;
  department: string;
  urgency: string;
  description: string;
}) => {
  const api = createAuthenticatedApi();
  return api.post('/ticket', data);
};



