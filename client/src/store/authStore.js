import { create } from 'zustand';
import axios from 'axios';

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  
  login: async (userId, password) => {
    try {
      const response = await axios.post('/api/auth/login', { userId, password });
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      set({ user, token, isAuthenticated: true });
      return { success: true, user };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Login failed' };
    }
  },
  
  logout: () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    set({ user: null, token: null, isAuthenticated: false });
  },
  
  updateFirstLogin: async (credentials) => {
    try {
      const response = await axios.post('/api/auth/first-login', credentials);
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      set({ user, token });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.error };
    }
  },
  
  fetchUser: async () => {
    try {
      const response = await axios.get('/api/auth/me');
      set({ user: response.data });
    } catch (error) {
      console.error('Failed to fetch user:', error);
    }
  }
}));

// Set token in axios if exists
const token = localStorage.getItem('token');
if (token) {
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

export default useAuthStore;
