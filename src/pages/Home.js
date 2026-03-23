import React, { useState, useEffect } from 'react';
import { getPublicPets, getMe } from '../services/api';
import { useNavigate } from 'react-router-dom';

function Home() {
    const navigate = useNavigate();
    const [pets, setPets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [userName, setUserName] = useState('');

    useEffect(() => {
        fetchPets();
        fetchUserName();
    }, []);

    const fetchUserName = async () => {
        try {
            const response = await getMe();
            setUserName(response.data.first_name);
        } catch (err) {
            console.error('Error fetching user:', err);
        }
    };

    const fetchPets = async () => {
        try {
            const response = await getPublicPets();
            setPets(response.data);
        } catch (err) {
            console.error('Error fetching pets:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('refresh');
        navigate('/login');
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
                    <span style={styles.navLinkRed} onClick={handleLogout}>Logout</span>
                </div>
            </nav>

            {/* Hero Section */}
            <div style={styles.hero}>
                <p style={styles.welcome}>👋 Welcome, {userName}!</p>
                <h2 style={styles.heroTitle}>Help Reunite Lost Pets 🐶🐱</h2>
                <p style={styles.heroText}>
                    Report a lost or found pet and help them get back home!
                </p>
                <button
                    style={styles.heroButton}
                    onClick={() => navigate('/submit-request')}
                >
                    Report a Pet
                </button>
            </div>

            {/* Pets Section */}
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Recently Reported Pets</h2>

                {loading ? (
                    <p style={styles.loading}>Loading pets...</p>
                ) : pets.length === 0 ? (
                    <p style={styles.loading}>No pets reported yet.</p>
                ) : (
                    <div style={styles.grid}>
                        {pets.map((pet) => (
                            <div key={pet.id} style={styles.card}>
                                {pet.photo ? (
                                    <img
                                        src={`http://127.0.0.1:8000${pet.photo}`}
                                        alt={pet.pet_type}
                                        style={styles.petPhoto}
                                    />
                                ) : (
                                    <div style={styles.noPhoto}>🐾 No Photo</div>
                                )}
                                <div style={styles.cardBody}>
                                    <div style={styles.cardHeader}>
                                        <h3 style={styles.petType}>{pet.pet_type}</h3>
                                        <span style={pet.request_type === 'Lost' ? styles.badgeLost : styles.badgeFound}>
                                            {pet.request_type}
                                        </span>
                                    </div>
                                    <p style={styles.petDetail}>🐾 Breed: {pet.breed}</p>
                                    <p style={styles.petDetail}>🎨 Color: {pet.color}</p>
                                    <p style={styles.petDetail}>📍 Location: {pet.location}</p>
                                    <p style={styles.petDetail}>📞 Contact: {pet.contact_info}</p>
                                    {pet.description && (
                                        <p style={styles.petDetail}>📝 {pet.description}</p>
                                    )}
                                    <p style={styles.petStatus}>Status: {pet.status}</p>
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
    navLinkRed: {
        color: '#ffcdd2',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: 'bold',
    },
    hero: {
        backgroundColor: '#388e3c',
        padding: '60px 32px',
        textAlign: 'center',
    },
    welcome: {
        color: '#c8e6c9',
        fontSize: '22px',
        marginBottom: '8px',
        fontWeight: 'bold',
    },
    heroTitle: {
        color: 'white',
        fontSize: '36px',
        marginBottom: '16px',
    },
    heroText: {
        color: '#c8e6c9',
        fontSize: '18px',
        marginBottom: '24px',
    },
    heroButton: {
        backgroundColor: 'white',
        color: '#2e7d32',
        padding: '12px 32px',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        cursor: 'pointer',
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
    cardBody: {
        padding: '16px',
    },
    cardHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px',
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
    badgeLost: {
        backgroundColor: '#ffcdd2',
        color: '#c62828',
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: 'bold',
    },
    badgeFound: {
        backgroundColor: '#c8e6c9',
        color: '#2e7d32',
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: 'bold',
    },
    petType: {
        color: '#2e7d32',
        fontSize: '20px',
        margin: 0,
    },
    petDetail: {
        color: '#555',
        fontSize: '14px',
        marginBottom: '4px',
    },
    petStatus: {
        color: '#2e7d32',
        fontWeight: 'bold',
        marginTop: '8px',
    },
    loading: {
        textAlign: 'center',
        color: '#666',
        fontSize: '18px',
    },
};

export default Home;