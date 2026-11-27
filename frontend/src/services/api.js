import axios from 'axios';

export const DEMO_USER_ID =
  import.meta.env.VITE_DEMO_USER_ID || '674000000000000000000001';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'x-demo-user-id': DEMO_USER_ID
  }
});

// User APIs
export const fetchAllUsers = () => api.get('/users');
export const fetchDiscoverUsers = (params = {}) => api.get('/users/discover', { params });
export const fetchUserById = (id) => api.get(`/users/${id}`);
export const updateUserProfile = (id, data) => api.put(`/users/${id}`, data);
export const createUserProfile = (data) => api.post('/users', data);

// Like / Pass APIs
export const likeProfile = (userId) => api.post(`/likes/${userId}`);
export const passProfile = (userId) => api.post(`/likes/${userId}/pass`);
export const fetchLikes = () => api.get('/likes');

// Match APIs
export const fetchMatches = () => api.get('/matches');

// Message APIs
export const fetchMessages = (matchId) => api.get(`/messages/${matchId}`);
export const sendMessage = (matchId, text) => api.post(`/messages/${matchId}`, { text });

export default api;
