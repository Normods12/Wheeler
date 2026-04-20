import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppNavbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashBoard from "./pages/DashBoard";
import AdminDashboard from "./pages/AdminDashboard"; 
import VehicleManagement from "./pages/VehicleManagement";
import BookingManagement from "./pages/BookingManagement";
import MaintenanceSchedule from "./pages/MaintenanceSchedule";
import UserManagement from "./pages/UserManagement";
import ProtectedRoute from "./components/ProtectedRoute";
import VehicleList from "./pages/VehicleList";
import VehicleDetails from "./pages/VehicleDetails";
import Booking from "./pages/Booking";
import Profile from "./pages/Profile";
import MyBookings from "./pages/MyBookings";
import BookingDetails from "./pages/BookingDetails";
import Notifications from "./pages/Notifications";
import RentalHistory from "./pages/RentalHistory";
import BookingSuccess from "./pages/BookingSuccess";
import { useAuth } from "./context/authContext";

function Home() {
  return (
    <div className="container my-5 text-center">
      <h1>Welcome to Two-Wheeler Rental</h1>
      <p className="lead">Rent your perfect ride today!</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vehicles" element={<VehicleList />} />
        <Route path="/vehicles/:id" element={<VehicleDetails />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute allowedRoles={["CUSTOMER", "ADMIN", "FLEET_MANAGER"]}>
              <Profile />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/my-bookings" 
          element={
            <ProtectedRoute allowedRoles={["CUSTOMER", "ADMIN", "FLEET_MANAGER"]}>
              <MyBookings />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/bookings/:id" 
          element={
            <ProtectedRoute allowedRoles={["CUSTOMER", "ADMIN", "FLEET_MANAGER"]}>
              <BookingDetails />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/notifications" 
          element={
            <ProtectedRoute allowedRoles={["CUSTOMER", "ADMIN", "FLEET_MANAGER"]}>
              <Notifications />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/rental-history" 
          element={
            <ProtectedRoute allowedRoles={["CUSTOMER", "ADMIN", "FLEET_MANAGER"]}>
              <RentalHistory />
            </ProtectedRoute>
          } 
        />
        <Route path="/booking/success" element={<BookingSuccess />} />
        <Route path="/booking/:id/success" element={<BookingSuccess />} />
        <Route path="/dashboard" element={<DashBoard />} />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/vehicles" 
          element={
            <ProtectedRoute allowedRoles={["ADMIN", "FLEET_MANAGER"]}>
              <VehicleManagement />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/bookings" 
          element={
            <ProtectedRoute allowedRoles={["ADMIN", "FLEET_MANAGER"]}>
              <BookingManagement />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/maintenance" 
          element={
            <ProtectedRoute allowedRoles={["ADMIN", "FLEET_MANAGER"]}>
              <MaintenanceSchedule />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/users" 
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <Profile />
            </ProtectedRoute>
          } 
        />  
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
    </BrowserRouter>
  );
}