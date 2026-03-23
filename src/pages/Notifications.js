import React, { useState, useEffect } from 'react';
import { getNotifications, markAsRead } from '../services/api';
import { useNavigate } from 'react-router-dom';

function Notifications() {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNotifications();
    }, []);

    const fetchNotifications = async () => {
        try {
            const response = await getNotifications();
            setNotifications(response.data);
        } catch (err) {
            console.error('Error fetching notifications:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleMarkRead = async (id) => {
        try {
            await markAsRead(id);
            // update locally
            setNotifications(notifications.map(n =>
                n.id === id ? { ...n, is_read: true } : n
            ));
        } catch (err) {
            console.error('Error marking as read:', err);
        }
    };

    const unreadCount = notifications.filter(n => !n.is_read).length;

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
                    <span style={styles.navLinkActive} onClick={() => navigate('/notifications')}>
                        🔔 Notifications {unreadCount > 0 && <span style={styles.badge}>{unreadCount}</span>}
                    </span>
                    <span style={styles.navLink} onClick={() => navigate('/profile')}>👤 Profile</span>
                </div>
            </nav>

            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>🔔 My Notifications</h2>

                {loading ? (
                    <p style={styles.loading}>Loading notifications...</p>
                ) : notifications.length === 0 ? (
                    <div style={styles.empty}>
                        <p>🎉 No notifications yet!</p>
                        <p style={styles.emptySubtext}>You'll be notified when admin reviews your pet request.</p>
                    </div>
                ) : (
                    <div style={styles.list}>
                        {notifications.map((notification) => (
                            <div
                                key={notification.id}
                                style={{
                                    ...styles.card,
                                    backgroundColor: notification.is_read ? 'white' : '#f0f8f0',
                                    borderLeft: notification.is_read ? '4px solid #ccc' : '4px solid #2e7d32',
                                }}
                            >
                                <div style={styles.cardTop}>
                                    <p style={styles.message}>{notification.message}</p>
                                    {!notification.is_read && (
                                        <span style={styles.unreadDot}>🟢 New</span>
                                    )}
                                </div>
                                <div style={styles.cardBottom}>
                                    <p style={styles.time}>
                                        📅 {new Date(notification.created_at).toLocaleString()}
                                    </p>
                                    {!notification.is_read && (
                                        <button
                                            style={styles.readButton}
                                            onClick={() => handleMarkRead(notification.id)}
                                        >
                                            Mark as Read
                                        </button>
                                    )}
                                    {notification.is_read && (
                                        <span style={styles.readText}>✅ Read</span>
                                    )}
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
        alignItems: 'center',
    },
    navLink: {
        color: 'white',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: 'bold',
    },
    navLinkActive: {
        color: '#ffeb3b',
        cursor: 'pointer',
        fontSize: '16px',
        fontWeight: 'bold',
        position: 'relative',
    },
    badge: {
        backgroundColor: 'red',
        color: 'white',
        borderRadius: '50%',
        padding: '2px 6px',
        fontSize: '12px',
        marginLeft: '4px',
    },
    section: {
        padding: '40px 32px',
        maxWidth: '800px',
        margin: '0 auto',
    },
    sectionTitle: {
        color: '#2e7d32',
        textAlign: 'center',
        marginBottom: '32px',
        fontSize: '28px',
    },
    list: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    card: {
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    },
    cardTop: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '12px',
    },
    message: {
        color: '#333',
        fontSize: '16px',
        margin: 0,
        flex: 1,
    },
    unreadDot: {
        fontSize: '12px',
        color: '#2e7d32',
        fontWeight: 'bold',
        marginLeft: '12px',
        whiteSpace: 'nowrap',
    },
    cardBottom: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    time: {
        color: '#888',
        fontSize: '13px',
        margin: 0,
    },
    readButton: {
        padding: '6px 16px',
        backgroundColor: '#2e7d32',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontSize: '13px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
    readText: {
        color: '#888',
        fontSize: '13px',
    },
    loading: {
        textAlign: 'center',
        color: '#666',
        fontSize: '18px',
    },
    empty: {
        textAlign: 'center',
        padding: '40px',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    },
    emptySubtext: {
        color: '#888',
        fontSize: '14px',
    },
};

export default Notifications;