import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authService = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
};

export const songService = {
  getAll: () => api.get('/songs'),
  getTrending: () => api.get('/songs/trending'),
  upload: (formData: FormData) => api.post('/songs', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  play: (id: number) => api.post(`/songs/${id}/play`)
};

export const playlistService = {
  create: (data: any) => api.post('/playlists', data),
  getById: (id: number) => api.get(`/playlists/${id}`),
};

export default api;
