import apiClient from './apiClient';

const workspaceApi = {
  addWorkSpace: async (payload) => {
    try {
      const response = await apiClient.post('/workspace/addWorkspaces', payload);
      // Assuming your backend returns a token upon successful login
      return response.data;
    } catch (error) {
      console.error('Workspace adding error : ', error.response?.data || error.message);
      throw error; // Re-throw to be handled by the calling component
    }
  },
  getWorkSpaces: async () => {
    try {
      const response = await apiClient.get('/workspace/getWorkspaces');
      // Assuming your backend returns a token upon successful login
      return response.data;
    } catch (error) {
      console.error('Workspace adding error : ', error.response?.data || error.message);
      throw error; // Re-throw to be handled by the calling component
    }
  },
  getBoardsByWorkspaceId: async (wId) => {
    try {
      console.log("H : ",wId);
      const response = await apiClient.get(`/workspace/${wId}/boards`);
      // Assuming your backend returns a token upon successful login
      return response.data;
    } catch (error) {
      console.error('Workspace adding error : ', error.response?.data || error.message);
      throw error; // Re-throw to be handled by the calling component
    }
  },
};

export default workspaceApi;