import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Home from './pages/Home';
import SubmitRequest from './pages/SubmitRequest';
import MyRequests from './pages/MyRequests';
import Search from './pages/Search';
import AdminDashboard from './pages/AdminDashboard';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import { getMe } from './services/api';

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    if (!token) {
        return <Navigate to="/login" />;
    }
    return children;
};

const AdminRoute = ({ children }) => {
    const [isAdmin, setIsAdmin] = useState(null);

    useEffect(() => {
        const checkAdmin = async () => {
            try {
                const response = await getMe();
                setIsAdmin(response.data.is_staff);
            } catch (err) {
                setIsAdmin(false);
            }
        };
        checkAdmin();
    }, []);

    if (isAdmin === null) return <p style={{textAlign:'center', marginTop:'40px'}}>Checking permissions...</p>;
    if (!isAdmin) return <Navigate to="/home" />;
    return children;
};

function App() {
    return (
        <Router>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected Routes */}
                <Route path="/home" element={
                    <ProtectedRoute><Home /></ProtectedRoute>
                } />
                <Route path="/submit-request" element={
                    <ProtectedRoute><SubmitRequest /></ProtectedRoute>
                } />
                <Route path="/my-requests" element={
                    <ProtectedRoute><MyRequests /></ProtectedRoute>
                } />
                <Route path="/search" element={
                    <ProtectedRoute><Search /></ProtectedRoute>
                } />
                <Route path="/notifications" element={
                    <ProtectedRoute><Notifications /></ProtectedRoute>
                } />
                <Route path="/profile" element={
                    <ProtectedRoute><Profile /></ProtectedRoute>
                } />

                {/* Admin Only Route */}
                <Route path="/admin" element={
                    <ProtectedRoute>
                        <AdminRoute>
                            <AdminDashboard />
                        </AdminRoute>
                    </ProtectedRoute>
                } />
            </Routes>
        </Router>
    );
}

export default App;