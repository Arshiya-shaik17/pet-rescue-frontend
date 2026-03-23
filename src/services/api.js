import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:8000/api';

const API = axios.create({
    baseURL: BASE_URL,
});

// attach token to every request
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// if token expired → redirect to login
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('refresh');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth APIs - no token needed
export const registerUser = (data) => axios.post(`${BASE_URL}/users/`, data);
export const loginUser = (data) => axios.post(`${BASE_URL}/login/`, data);

// Pet Request APIs
export const submitPetRequest = (data) => API.post('/pet-requests/', data);
export const getMyPetRequests = () => API.get('/pet-requests/');
export const getPublicPets = () => API.get('/public-pets/');

// Admin APIs
export const approvePetRequest = (id, data) => API.patch(`/admin/approve/${id}/`, data);

// Search API
export const searchPets = (params) => API.get('/search/', { params });

// Me API
export const getMe = () => API.get('/me/');

// Notification APIs
export const getNotifications = () => API.get('/notifications/');
export const markAsRead = (id) => API.patch(`/notifications/${id}/read/`, {});

// Profile APIs
export const getProfile = () => API.get('/profile/');
export const updateProfile = (data) => API.put('/profile/', data);
export const changePassword = (data) => API.put('/change-password/', data);
export const deleteAccount = () => API.delete('/delete-account/');

export default API;