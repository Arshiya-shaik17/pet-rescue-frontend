import React, { useState, useEffect } from 'react';
import { getMyPetRequests } from '../services/api';
import { useNavigate } from 'react-router-dom';

function MyRequests() {
    const navigate = useNavigate();
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMyRequests();
    }, []);

    const fetchMyRequests = async () => {
        try {
            const response = await getMyPetRequests();
            setRequests(response.data);
        } catch (err) {
            console.error('Error fetching requests:', err);
        } finally {
            setLoading(false);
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
                <h1 style={styles.logo}>🐾 PetRescue</h1>
                <div style={styles.navLinks}>
                    <span style={styles.navLink} onClick={() => navigate('/home')}>Home</span>
                    <span style={styles.navLink} onClick={() => navigate('/search')}>Search</span>
                    <span style={styles.navLink} onClick={() => navigate('/submit-request')}>Report Pet</span>
                    <span style={styles.navLink} onClick={() => navigate('/my-requests')}>My Requests</span>
                    <span style={styles.navLink} onClick={() => navigate('/notifications')}>🔔 Notifications</span>
                    <span style={styles.navLink} onClick={() => navigate('/profile')}>👤 Profile</span>
                </div>
            </nav>

            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>📋 My Pet Requests</h2>

                {loading ? (
                    <p style={styles.loading}>Loading your requests...</p>
                ) : requests.length === 0 ? (
                    <div style={styles.empty}>
                        <p>You haven't submitted any requests yet.</p>
                        <button
                            style={styles.button}
                            onClick={() => navigate('/submit-request')}
                        >
                            Report a Pet
                        </button>
                    </div>
                ) : (
                    <div style={styles.grid}>
                        {requests.map((req) => (
                            <div key={req.id} style={styles.card}>
                                {/* Pet Photo */}
                                {req.photo ? (
                                    <img
                                        src={`http://127.0.0.1:8000${req.photo}`}
                                        alt={req.pet_type}
                                        style={styles.petPhoto}
                                    />
                                ) : (
                                    <div style={styles.noPhoto}>🐾 No Photo</div>
                                )}

                                <div style={styles.cardBody}>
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
                                    {req.description && (
                                        <p style={styles.detail}>📝 {req.description}</p>
                                    )}
                                    <p style={styles.detail}>📅 Date: {new Date(req.created_at).toLocaleDateString()}</p>
                                    <div style={styles.statusContainer}>
                                        <span style={{
                                            ...styles.status,
                                            color: getStatusColor(req.status),
                                            borderColor: getStatusColor(req.status),
                                        }}>
                                            ● {req.status}
                                        </span>
                                    </div>
                                </div>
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
        backgroundColor: '#2e7d32',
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
    section: {
        padding: '40px 32px',
    },
    sectionTitle: {
        color: '#2e7d32',
        textAlign: 'center',
        marginBottom: '32px',
        fontSize: '28px',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '24px',
    },
    card: {
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        overflow: 'hidden',
        padding: '0',
    },
    petPhoto: {
        width: '100%',
        height: '200px',
        objectFit: 'cover',
    },
    noPhoto: {
        width: '100%',
        height: '150px',
        backgroundColor: '#c8e6c9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '32px',
    },
    cardBody: {
        padding: '16px',
    },
    cardTop: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px',
    },
    petType: {
        color: '#2e7d32',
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
    statusContainer: {
        marginTop: '12px',
        paddingTop: '12px',
        borderTop: '1px solid #eee',
    },
    status: {
        fontWeight: 'bold',
        fontSize: '14px',
        border: '1px solid',
        padding: '4px 12px',
        borderRadius: '20px',
    },
    loading: {
        textAlign: 'center',
        color: '#666',
        fontSize: '18px',
    },
    empty: {
        textAlign: 'center',
        color: '#666',
        fontSize: '18px',
    },
    button: {
        marginTop: '16px',
        padding: '12px 32px',
        backgroundColor: '#2e7d32',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
};

export default MyRequests;