import React, { useState, useEffect } from 'react';
import { approvePetRequest } from '../services/api';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
    const navigate = useNavigate();
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchAllRequests();
    }, []);

    const fetchAllRequests = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://127.0.0.1:8000/api/pet-requests/', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setRequests(response.data);
        } catch (err) {
            console.error('Error fetching requests:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleApproval = async (id, status) => {
        try {
            const token = localStorage.getItem('token');
            await axios.patch(
                `http://127.0.0.1:8000/api/admin/approve/${id}/`,
                { status },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMessage(`Request ${status} successfully!`);
            fetchAllRequests(); // refresh list
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setMessage('Failed to update status. Make sure you are admin!');
        }
    };

    const getStatusColor = (status) => {
        if (status === 'Accepted') return '#2e7d32';
        if (status === 'Rejected') return '#c62828';
        return '#f57c00';
    };

    return (
        <div style={styles.container}>
            {/* Navbar */}
            <nav style={styles.navbar}>
                <h1 style={styles.logo}>🐾 PetRescue Admin</h1>
                <div style={styles.navLinks}>
                    <span style={styles.navLink} onClick={() => navigate('/home')}>
                        Go to Home
                    </span>
                    <span style={styles.navLinkRed} onClick={() => {
                        localStorage.removeItem('token');
                        navigate('/login');
                    }}>
                        Logout
                    </span>
                </div>
            </nav>

            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>👨‍💼 Admin Dashboard</h2>
                <p style={styles.subtitle}>Review and manage all pet requests</p>

                {message && <p style={styles.message}>{message}</p>}

                {loading ? (
                    <p style={styles.loading}>Loading requests...</p>
                ) : requests.length === 0 ? (
                    <p style={styles.loading}>No requests found.</p>
                ) : (
                    <div style={styles.grid}>
                        {requests.map((req) => (
                            <div key={req.id} style={styles.card}>
                                <div style={styles.cardTop}>
                                    <h3 style={styles.petType}>{req.pet_type}</h3>
                                    <span style={{
                                        ...styles.badge,
                                        backgroundColor: req.request_type === 'Lost' ? '#ffcdd2' : '#c8e6c9',
                                        color: req.request_type === 'Lost' ? '#c62828' : '#2e7d32',
                                    }}>
                                        {req.request_type}
                                    </span>
                                </div>

                                <p style={styles.detail}>🐾 Breed: {req.breed}</p>
                                <p style={styles.detail}>🎨 Color: {req.color}</p>
                                <p style={styles.detail}>📍 Location: {req.location}</p>
                                <p style={styles.detail}>📞 Contact: {req.contact_info}</p>
                                <p style={styles.detail}>👤 User ID: {req.user}</p>
                                <p style={styles.detail}>📅 Date: {new Date(req.created_at).toLocaleDateString()}</p>

                                {/* Status */}
                                <div style={styles.statusRow}>
                                    <span style={{
                                        ...styles.status,
                                        color: getStatusColor(req.status),
                                        borderColor: getStatusColor(req.status),
                                    }}>
                                        ● {req.status}
                                    </span>
                                </div>

                                {/* Action Buttons - only show if Pending */}
                                {req.status === 'Pending' && (
                                    <div style={styles.buttonRow}>
                                        <button
                                            style={styles.acceptButton}
                                            onClick={() => handleApproval(req.id, 'Accepted')}
                                        >
                                            ✓ Accept
                                        </button>
                                        <button
                                            style={styles.rejectButton}
                                            onClick={() => handleApproval(req.id, 'Rejected')}
                                        >
                                            ✕ Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh',
        backgroundColor: '#f0f8f0',
    },
    navbar: {
        backgroundColor: '#1b5e20',
        padding: '16px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logo: {
        color: 'white',
        margin: 0,
        fontSize: '24px',
    },
    navLinks: {
        display: 'flex',
        gap: '24px',
    },
    navLink: {
        color: 'white',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: 'bold',
    },
    navLinkRed: {
        color: '#ffcdd2',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: 'bold',
    },
    section: {
        padding: '40px 32px',
    },
    sectionTitle: {
        color: '#1b5e20',
        textAlign: 'center',
        marginBottom: '8px',
        fontSize: '28px',
    },
    subtitle: {
        textAlign: 'center',
        color: '#666',
        marginBottom: '32px',
    },
    message: {
        textAlign: 'center',
        color: '#2e7d32',
        fontWeight: 'bold',
        fontSize: '16px',
        marginBottom: '16px',
        backgroundColor: '#c8e6c9',
        padding: '12px',
        borderRadius: '8px',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '24px',
    },
    card: {
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    },
    cardTop: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px',
    },
    petType: {
        color: '#1b5e20',
        fontSize: '20px',
        margin: 0,
    },
    badge: {
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: 'bold',
    },
    detail: {
        color: '#555',
        fontSize: '14px',
        marginBottom: '4px',
    },
    statusRow: {
        marginTop: '12px',
        paddingTop: '12px',
        borderTop: '1px solid #eee',
        marginBottom: '12px',
    },
    status: {
        fontWeight: 'bold',
        fontSize: '14px',
        border: '1px solid',
        padding: '4px 12px',
        borderRadius: '20px',
    },
    buttonRow: {
        display: 'flex',
        gap: '12px',
    },
    acceptButton: {
        flex: 1,
        padding: '10px',
        backgroundColor: '#2e7d32',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
    rejectButton: {
        flex: 1,
        padding: '10px',
        backgroundColor: '#c62828',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
    loading: {
        textAlign: 'center',
        color: '#666',
        fontSize: '18px',
    },
};

export default AdminDashboard;