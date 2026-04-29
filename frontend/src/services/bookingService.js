import api from './api';

const API_URL = '/bookings';

const bookingService = {
  getEstimate: async (bookingData) => {
    return await api.post(`${API_URL}/estimate`, bookingData);
  },

  createBooking: async (bookingData) => {
    return await api.post(API_URL, bookingData);
  },

  getMyBookings: async () => {
    return await api.get(`${API_URL}/my-bookings`);
  },

  getProviderRequests: async () => {
    return await api.get(`${API_URL}/provider-requests`);
  },

  updateBookingStatus: async (id, status) => {
    return await api.put(`${API_URL}/${id}/status`, { status });
  }
};

export default bookingService;
