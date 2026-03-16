import axios from 'axios';

const API = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
});

// automatically attach token to every request
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth APIs
export const registerUser = (data) => API.post('/users/', data);
export const loginUser = (data) => API.post('/login/', data);

// Pet Request APIs
export const submitPetRequest = (data) => API.post('/pet-requests/', data);
export const getMyPetRequests = () => API.get('/pet-requests/');
export const getPublicPets = () => API.get('/public-pets/');

// Admin APIs
export const approvePetRequest = (id, data) => API.patch(`/admin/approve/${id}/`, data);

// Search API
export const searchPets = (params) => API.get('/search/', { params });

export default API;
// Get current logged in user info
export const getMe = () => API.get('/me/');