import apiClient from './apiClient';

const authApi = {
  login: async (credentials) => {
    try {
      const response = await apiClient.post('/auth/login', credentials);
      // Assuming your backend returns a token upon successful login
      return response.data;
    } catch (error) {
      console.error('Login error:', error.response?.data || error.message);
      throw error; // Re-throw to be handled by the calling component
    }
  },

  signup: async (userData) => {
    try {
      const response = await apiClient.post('/auth/signup', userData);
      return response.data;
    } catch (error) {
      console.error('Signup error:', error.response?.data || error.message);
      throw error;
    }
  },

  // You might add other auth-related calls here, e.g., forgotPassword, resetPassword
};

export default authApi;