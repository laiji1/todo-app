import axios from 'axios';

const API_URL = 'http://localhost:8000/api/tasks/';

const taskService = {
    // Get all tasks
    getTasks: async () => {
        try {
            const response = await axios.get(API_URL);
            return response.data;
        } catch (error) {
            console.error('Error fetching tasks:', error);
            throw error;
        }
    },

    // Get single task
    getTask: async (id) => {
        try {
            const response = await axios.get(`${API_URL}${id}/`);
            return response.data;
        } catch (error) {
            console.error('Error fetching task:', error);
            throw error;
        }
    },

    // Create task
    createTask: async (task) => {
        try {
            const response = await axios.post(API_URL, task);
            return response.data;
        } catch (error) {
            console.error('Error creating task:', error);
            throw error;
        }
    },

    // Update task
    updateTask: async (id, task) => {
        try {
            const response = await axios.put(`${API_URL}${id}/`, task);
            return response.data;
        } catch (error) {
            console.error('Error updating task:', error);
            throw error;
        }
    },

    // Delete task
    deleteTask: async (id) => {
        try {
            await axios.delete(`${API_URL}${id}/`);
            return true;
        } catch (error) {
            console.error('Error deleting task:', error);
            throw error;
        }
    }
};

export default taskService;