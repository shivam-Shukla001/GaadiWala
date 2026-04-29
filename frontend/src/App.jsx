import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Layout from './components/layout/Layout'
import ProtectedRoute from './routes/ProtectedRoute'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import VehiclesList from './pages/VehiclesList'
import VehicleDetails from './pages/VehicleDetails'
import AddEditVehicle from './pages/AddEditVehicle'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'

import AdminRoute from './routes/AdminRoute'
import AdminLayout from './components/layout/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminUsers from './pages/admin/AdminUsers'
import AdminVehicles from './pages/admin/AdminVehicles'
import AdminBookings from './pages/admin/AdminBookings'
import AdminPayments from './pages/admin/AdminPayments'

import Search from './pages/Search'
import SelectVehicle from './pages/SelectVehicle'
import Checkout from './pages/Checkout'
import MyRides from './pages/MyRides'
import ProviderRequests from './pages/ProviderRequests'
import MassBooking from './pages/MassBooking'
import Ambulance from './pages/Ambulance'
import FareSummary from './pages/FareSummary'
import Payment from './pages/Payment'
import Confirmation from './pages/Confirmation'
import Receipt from './pages/Receipt'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            {/* Public Routes */}
            <Route index element={<Home />} />
            <Route path="vehicles" element={<VehiclesList />} />
            <Route path="vehicles/:id" element={<VehicleDetails />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />

            {/* Protected Routes */}
            <Route path="dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="search" element={
              <ProtectedRoute>
                <Search />
              </ProtectedRoute>
            } />
            <Route path="select-vehicle" element={
              <ProtectedRoute>
                <SelectVehicle />
              </ProtectedRoute>
            } />
            <Route path="checkout/:id" element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            } />
            <Route path="my-rides" element={
              <ProtectedRoute>
                <MyRides />
              </ProtectedRoute>
            } />
            <Route path="provider/requests" element={
              <ProtectedRoute>
                <ProviderRequests />
              </ProtectedRoute>
            } />
            <Route path="mass-booking" element={
              <ProtectedRoute>
                <MassBooking />
              </ProtectedRoute>
            } />
            <Route path="ambulance" element={
              <ProtectedRoute>
                <Ambulance />
              </ProtectedRoute>
            } />
            <Route path="fare-summary/:type/:id" element={
              <ProtectedRoute>
                <FareSummary />
              </ProtectedRoute>
            } />
            <Route path="payment/:type/:id" element={
              <ProtectedRoute>
                <Payment />
              </ProtectedRoute>
            } />
            <Route path="confirmation/:type/:id" element={
              <ProtectedRoute>
                <Confirmation />
              </ProtectedRoute>
            } />
            <Route path="receipt/:type/:id" element={
              <ProtectedRoute>
                <Receipt />
              </ProtectedRoute>
            } />
            
            <Route path="vehicles/new" element={
              <ProtectedRoute>
                <AddEditVehicle />
              </ProtectedRoute>
            } />
            <Route path="vehicles/:id/edit" element={
              <ProtectedRoute>
                <AddEditVehicle />
              </ProtectedRoute>
            } />

            {/* Catch All */}
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="vehicles" element={<AdminVehicles />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="payments" element={<AdminPayments />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
