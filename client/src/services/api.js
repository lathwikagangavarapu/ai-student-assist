/**
 * API Service - Handles all backend API calls
 * Uses Axios for HTTP requests
 */

import axios from 'axios';

// API base URL - adjust based on environment
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Create axios instance with default config
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 second timeout
});

/**
 * Generate AI response
 * @param {string} prompt - User input text
 * @param {string} mode - Selected mode (explain, mcq, summarize, improve)
 * @returns {Promise<object>} API response
 */
export const generateResponse = async (prompt, mode) => {
  try {
    const response = await apiClient.post('/ai/generate', {
      prompt,
      mode,
    });
    return response.data;
  } catch (error) {
    // Handle error response
    if (error.response) {
      // Server responded with error status
      const { message, errors } = error.response.data;
      throw new Error(message || errors?.[0]?.msg || 'Server error occurred');
    } else if (error.request) {
      // Request made but no response
      throw new Error('No response from server. Please check your connection.');
    } else {
      // Error in request setup
      throw new Error(error.message || 'Failed to send request');
    }
  }
};

export default {
  generateResponse,
};
