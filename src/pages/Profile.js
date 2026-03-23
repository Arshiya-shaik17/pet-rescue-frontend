import React, { useState, useEffect } from 'react';
import { getProfile, updateProfile, changePassword, deleteAccount } from '../services/api';
import { useNavigate } from 'react-router-dom';

function Profile() {
    const navigate = useNavigate();
    const [profile, setProfile] = useState({
        first_name: '',
        last_name: '',
        email: '',
    });
    const [passwords, setPasswords] = useState({
        old_password: '',
        new_password: '',
        confirm_password: '',
    });
    const [activeTab, setActiveTab] = useState('profile');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await getProfile();
            setProfile(response.data);
        } catch (err) {
            console.error('Error fetching profile:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleProfileChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handlePasswordChange = (e) => {
        setPasswords({ ...passwords, [e.target.name]: e.target.value });
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        try {
            await updateProfile({
                first_name: profile.first_name,
                last_name: profile.last_name,
                email: profile.email,
            });
            setMessage('Profile updated successfully! ✅');
        } catch (err) {
            setError('Failed to update profile. Please try again.');
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (passwords.new_password !== passwords.confirm_password) {
            setError('New passwords do not match!');
            return;
        }

        try {
            await changePassword({
                old_password: passwords.old_password,
                new_password: passwords.new_password,
            });
            setMessage('Password changed successfully! ✅');
            setPasswords({ old_password: '', new_password: '', confirm_password: '' });
        } catch (err) {
            setError('Old password is incorrect!');
        }
    };

    const handleDeleteAccount = async () => {
        const confirm = window.confirm(
            'Are you sure you want to delete your account? This cannot be undone!'
        );
        if (!confirm) return;

        try {
            await deleteAccount();
            localStorage.removeItem('token');
            localStorage.removeItem('refresh');
            navigate('/login');
        } catch (err) {
            setError('Failed to delete account.');
        }
    };

    if (loading) return <p style={{ textAlign: 'center', marginTop: '40px' }}>Loading...</p>;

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
                    <span style={styles.navLinkRed} onClick={() => {
                        localStorage.removeItem('token');
                        navigate('/login');
                    }}>Logout</span>
                </div>
            </nav>

            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>👤 My Profile</h2>

                {/* Tabs */}
                <div style={styles.tabs}>
                    <button
                        style={activeTab === 'profile' ? styles.activeTab : styles.tab}
                        onClick={() => { setActiveTab('profile'); setMessage(''); setError(''); }}
                    >
                        Edit Profile
                    </button>
                    <button
                        style={activeTab === 'password' ? styles.activeTab : styles.tab}
                        onClick={() => { setActiveTab('password'); setMessage(''); setError(''); }}
                    >
                        Change Password
                    </button>
                    <button
                        style={activeTab === 'delete' ? styles.activeDangerTab : styles.dangerTab}
                        onClick={() => { setActiveTab('delete'); setMessage(''); setError(''); }}
                    >
                        Delete Account
                    </button>
                </div>

                {/* Messages */}
                {message && <p style={styles.success}>{message}</p>}
                {error && <p style={styles.error}>{error}</p>}

                {/* Edit Profile Tab */}
                {activeTab === 'profile' && (
                    <div style={styles.card}>
                        <h3 style={styles.cardTitle}>Edit Profile</h3>
                        <form onSubmit={handleUpdateProfile}>
                            <label style={styles.label}>First Name</label>
                            <input
                                style={styles.input}
                                type="text"
                                name="first_name"
                                value={profile.first_name}
                                onChange={handleProfileChange}
                                required
                            />
                            <label style={styles.label}>Last Name</label>
                            <input
                                style={styles.input}
                                type="text"
                                name="last_name"
                                value={profile.last_name}
                                onChange={handleProfileChange}
                                required
                            />
                            <label style={styles.label}>Email</label>
                            <input
                                style={styles.input}
                                type="email"
                                name="email"
                                value={profile.email}
                                onChange={handleProfileChange}
                                required
                            />
                            <button style={styles.button} type="submit">
                                Update Profile
                            </button>
                        </form>
                    </div>
                )}

                {/* Change Password Tab */}
                {activeTab === 'password' && (
                    <div style={styles.card}>
                        <h3 style={styles.cardTitle}>Change Password</h3>
                        <form onSubmit={handleChangePassword}>
                            <label style={styles.label}>Old Password</label>
                            <input
                                style={styles.input}
                                type="password"
                                name="old_password"
                                value={passwords.old_password}
                                onChange={handlePasswordChange}
                                required
                            />
                            <label style={styles.label}>New Password</label>
                            <input
                                style={styles.input}
                                type="password"
                                name="new_password"
                                value={passwords.new_password}
                                onChange={handlePasswordChange}
                                required
                            />
                            <label style={styles.label}>Confirm New Password</label>
                            <input
                                style={styles.input}
                                type="password"
                                name="confirm_password"
                                value={passwords.confirm_password}
                                onChange={handlePasswordChange}
                                required
                            />
                            <button style={styles.button} type="submit">
                                Change Password
                            </button>
                        </form>
                    </div>
                )}

                {/* Delete Account Tab */}
                {activeTab === 'delete' && (
                    <div style={styles.card}>
                        <h3 style={styles.cardTitle}>Delete Account</h3>
                        <p style={styles.warningText}>
                            ⚠️ Warning! This action is permanent and cannot be undone.
                            All your pet requests and notifications will be deleted too!
                        </p>
                        <button
                            style={styles.deleteButton}
                            onClick={handleDeleteAccount}
                        >
                            🗑️ Delete My Account
                        </button>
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
        alignItems: 'center',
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
        maxWidth: '600px',
        margin: '0 auto',
    },
    sectionTitle: {
        color: '#2e7d32',
        textAlign: 'center',
        marginBottom: '32px',
        fontSize: '28px',
    },
    tabs: {
        display: 'flex',
        gap: '12px',
        marginBottom: '24px',
        justifyContent: 'center',
    },
    tab: {
        padding: '10px 24px',
        backgroundColor: 'white',
        color: '#2e7d32',
        border: '2px solid #2e7d32',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 'bold',
    },
    activeTab: {
        padding: '10px 24px',
        backgroundColor: '#2e7d32',
        color: 'white',
        border: '2px solid #2e7d32',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 'bold',
    },
    dangerTab: {
        padding: '10px 24px',
        backgroundColor: 'white',
        color: '#c62828',
        border: '2px solid #c62828',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 'bold',
    },
    activeDangerTab: {
        padding: '10px 24px',
        backgroundColor: '#c62828',
        color: 'white',
        border: '2px solid #c62828',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 'bold',
    },
    card: {
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '32px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    },
    cardTitle: {
        color: '#2e7d32',
        marginBottom: '24px',
        fontSize: '20px',
    },
    label: {
        display: 'block',
        color: '#333',
        marginBottom: '6px',
        fontWeight: 'bold',
        fontSize: '14px',
    },
    input: {
        width: '100%',
        padding: '12px',
        marginBottom: '16px',
        borderRadius: '8px',
        border: '1px solid #ccc',
        fontSize: '14px',
        boxSizing: 'border-box',
    },
    button: {
        width: '100%',
        padding: '12px',
        backgroundColor: '#2e7d32',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
    deleteButton: {
        width: '100%',
        padding: '12px',
        backgroundColor: '#c62828',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
    warningText: {
        color: '#c62828',
        fontSize: '14px',
        marginBottom: '24px',
        lineHeight: '1.6',
    },
    success: {
        color: '#2e7d32',
        textAlign: 'center',
        backgroundColor: '#c8e6c9',
        padding: '12px',
        borderRadius: '8px',
        marginBottom: '16px',
        fontWeight: 'bold',
    },
    error: {
        color: '#c62828',
        textAlign: 'center',
        backgroundColor: '#ffcdd2',
        padding: '12px',
        borderRadius: '8px',
        marginBottom: '16px',
        fontWeight: 'bold',
    },
};

export default Profile;