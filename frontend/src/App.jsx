import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Loader from './components/Loader';

import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import NotFound from './pages/NotFound';

import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import UploadRecord from './pages/UploadRecord';
import ViewRecords from './pages/ViewRecords';
import ShareRecord from './pages/ShareRecord';
import ViewRequests from './pages/ViewRequests';
import Profile from './pages/Profile';
import ActivityLogs from './pages/ActivityLogs';
import Timeline from './pages/Timeline';

import DoctorShared from './pages/DoctorShared';
import DoctorRequests from './pages/DoctorRequests';
import DoctorPatients from './pages/DoctorPatients';
import DoctorRequestAccess from './pages/DoctorRequestAccess';
import DoctorDirectory from './pages/DoctorDirectory';
import Appointments from './pages/Appointments';
import Messages from './pages/Messages';

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader text="Loading..." />
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={user ? <Navigate to={user.role === 'doctor' ? '/doctor/dashboard' : '/dashboard'} replace /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to={user.role === 'doctor' ? '/doctor/dashboard' : '/dashboard'} replace /> : <Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['patient', 'admin']}><PatientDashboard /></ProtectedRoute>} />
      <Route path="/records" element={<ProtectedRoute allowedRoles={['patient', 'admin']}><ViewRecords /></ProtectedRoute>} />
      <Route path="/upload" element={<ProtectedRoute allowedRoles={['patient', 'admin']}><UploadRecord /></ProtectedRoute>} />
      <Route path="/doctors" element={<ProtectedRoute allowedRoles={['patient', 'admin']}><DoctorDirectory /></ProtectedRoute>} />
      <Route path="/share" element={<ProtectedRoute allowedRoles={['patient', 'admin']}><ShareRecord /></ProtectedRoute>} />
      <Route path="/requests" element={<ProtectedRoute allowedRoles={['patient', 'admin']}><ViewRequests /></ProtectedRoute>} />
      <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/activity" element={<ProtectedRoute><ActivityLogs /></ProtectedRoute>} />
      <Route path="/timeline" element={<ProtectedRoute allowedRoles={['patient', 'admin']}><Timeline /></ProtectedRoute>} />

      <Route path="/doctor/dashboard" element={<ProtectedRoute allowedRoles={['doctor', 'admin']}><DoctorDashboard /></ProtectedRoute>} />
      <Route path="/doctor/shared" element={<ProtectedRoute allowedRoles={['doctor', 'admin']}><DoctorShared /></ProtectedRoute>} />
      <Route path="/doctor/requests" element={<ProtectedRoute allowedRoles={['doctor', 'admin']}><DoctorRequests /></ProtectedRoute>} />
      <Route path="/doctor/patients" element={<ProtectedRoute allowedRoles={['doctor', 'admin']}><DoctorPatients /></ProtectedRoute>} />
      <Route path="/doctor/request" element={<ProtectedRoute allowedRoles={['doctor', 'admin']}><DoctorRequestAccess /></ProtectedRoute>} />
      <Route path="/doctor/appointments" element={<ProtectedRoute allowedRoles={['doctor', 'admin']}><Appointments /></ProtectedRoute>} />
      <Route path="/doctor/messages" element={<ProtectedRoute allowedRoles={['doctor', 'admin']}><Messages /></ProtectedRoute>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return <AppRoutes />;
}
export default App;
