import api from './api';

const API_URL = '/mass-bookings';

// Create mass booking
const createMassBooking = async (bookingData) => {
  const response = await api.post(API_URL, bookingData);
  return response.data;
};

// Get user mass bookings
const getMyMassBookings = async () => {
  const response = await api.get(`${API_URL}/my-bookings`);
  return response.data;
};

// Get mass booking by ID
const getMassBookingById = async (id) => {
  const response = await api.get(`${API_URL}/${id}`);
  return response.data;
};

// Update payment status
const updatePaymentStatus = async (id, paymentData) => {
  const response = await api.put(`${API_URL}/${id}/payment`, paymentData);
  return response.data;
};

const massBookingService = {
  createMassBooking,
  getMyMassBookings,
  getMassBookingById,
  updatePaymentStatus,
};

export default massBookingService;
