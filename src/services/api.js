import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const optimizeProduct = async (asin) => {
  const response = await axios.post(`${API_URL}/optimize`, { asin });
  return response.data;
};

export const getHistory = async (asin) => {
  const response = await axios.get(`${API_URL}/history/${asin}`);
  return response.data;
};

export const getLatestListing = async (asin) => {
  const response = await axios.get(`${API_URL}/listings/${asin}`);
  return response.data;
};