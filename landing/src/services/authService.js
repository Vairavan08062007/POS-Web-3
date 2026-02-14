import api from './api';

export const authService = {
    login: async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            return response.data;
        } catch (error) {
            throw error.response?.data?.detail || 'Login failed';
        }
    },

    register: async (userData) => {
        try {
            const response = await api.post('/auth/register', userData);
            return response.data;
        } catch (error) {
            throw error.response?.data?.detail || 'Registration failed';
        }
    },

    forgotPassword: async (email) => {
        try {
            const response = await api.post('/auth/forgot-password', { email });
            return response.data;
        } catch (error) {
            throw error.response?.data?.detail || 'Request failed';
        }
    },

    resetPassword: async (token, newPassword) => {
        try {
            const response = await api.post('/auth/reset-password', { token, new_password: newPassword });
            return response.data;
        } catch (error) {
            throw error.response?.data?.detail || 'Reset failed';
        }
    },

    fetchLoginContent: async () => {
        try {
            const response = await api.get('/content/login');
            return response.data;
        } catch (error) {
            console.error('Failed to fetch login content', error);
            return [];
        }
    },

    updateLoginContent: async (key, value) => {
        try {
            const response = await api.put('/content/login', { key, value });
            return response.data;
        } catch (error) {
            throw error.response?.data?.detail || 'Update failed';
        }
    },

    // Setup initial data if needed (admin/content)
    setup: async () => {
        try {
            await api.post('/auth/setup');
        } catch (error) {
            console.error('Setup failed', error);
        }
    }
};
