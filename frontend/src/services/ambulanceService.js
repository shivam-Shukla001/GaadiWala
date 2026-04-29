import api from './api';

const API_URL = '/ambulance';

// Create ambulance request
const createAmbulanceRequest = async (requestData) => {
  const response = await api.post(API_URL, requestData);
  return response.data;
};

// Get user ambulance requests
const getMyAmbulanceRequests = async () => {
  const response = await api.get(`${API_URL}/my-requests`);
  return response.data;
};

// Get ambulance request by ID
const getAmbulanceRequestById = async (id) => {
  const response = await api.get(`${API_URL}/${id}`);
  return response.data;
};

// Update payment status
const updatePaymentStatus = async (id, paymentData) => {
  const response = await api.put(`${API_URL}/${id}/payment`, paymentData);
  return response.data;
};

const ambulanceService = {
  createAmbulanceRequest,
  getMyAmbulanceRequests,
  getAmbulanceRequestById,
  updatePaymentStatus,
};

export default ambulanceService;
