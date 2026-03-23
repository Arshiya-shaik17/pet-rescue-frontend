import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function SubmitRequest() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        request_type: 'Lost',
        pet_type: '',
        breed: '',
        color: '',
        location: '',
        contact_info: '',
        description: '',
    });
    const [photo, setPhoto] = useState(null);
    const [preview, setPreview] = useState(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        setPhoto(file);
        // show preview
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');

            // use FormData to send photo + text together
            const data = new FormData();
            data.append('request_type', formData.request_type);
            data.append('pet_type', formData.pet_type);
            data.append('breed', formData.breed);
            data.append('color', formData.color);
            data.append('location', formData.location);
            data.append('contact_info', formData.contact_info);
            data.append('description', formData.description);
            if (photo) {
                data.append('photo', photo);
            }

            await axios.post('http://127.0.0.1:8000/api/pet-requests/', data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                }
            });

            setSuccess('Pet request submitted! Status: Pending');
            setTimeout(() => navigate('/my-requests'), 2000);
        } catch (err) {
            setError('Failed to submit. Please try again.');
        }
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
                </div>
            </nav>

            <div style={styles.formContainer}>
                <div style={styles.card}>
                    <h2 style={styles.title}>🐾 Report a Pet</h2>

                    {error && <p style={styles.error}>{error}</p>}
                    {success && <p style={styles.success}>{success}</p>}

                    <form onSubmit={handleSubmit}>
                        {/* Request Type */}
                        <label style={styles.label}>Request Type</label>
                        <select
                            style={styles.input}
                            name="request_type"
                            onChange={handleChange}
                            value={formData.request_type}
                        >
                            <option value="Lost">Lost</option>
                            <option value="Found">Found</option>
                        </select>

                        {/* Pet Type */}
                        <label style={styles.label}>Pet Type</label>
                        <input
                            style={styles.input}
                            type="text"
                            name="pet_type"
                            placeholder="e.g. Dog, Cat, Bird"
                            onChange={handleChange}
                            required
                        />

                        {/* Breed */}
                        <label style={styles.label}>Breed</label>
                        <input
                            style={styles.input}
                            type="text"
                            name="breed"
                            placeholder="e.g. Labrador, Persian"
                            onChange={handleChange}
                            required
                        />

                        {/* Color */}
                        <label style={styles.label}>Color</label>
                        <input
                            style={styles.input}
                            type="text"
                            name="color"
                            placeholder="e.g. Brown, White"
                            onChange={handleChange}
                            required
                        />

                        {/* Location */}
                        <label style={styles.label}>Location</label>
                        <input
                            style={styles.input}
                            type="text"
                            name="location"
                            placeholder="e.g. Hyderabad, Banjara Hills"
                            onChange={handleChange}
                            required
                        />

                        {/* Contact Info */}
                        <label style={styles.label}>Contact Info</label>
                        <input
                            style={styles.input}
                            type="text"
                            name="contact_info"
                            placeholder="e.g. 9999999999"
                            onChange={handleChange}
                            required
                        />

                        {/* Description */}
                        <label style={styles.label}>Description</label>
                        <textarea
                            style={styles.textarea}
                            name="description"
                            placeholder="Describe the pet — any special marks, behavior, collar color etc."
                            onChange={handleChange}
                            rows={4}
                        />

                        {/* Photo Upload */}
                        <label style={styles.label}>Pet Photo (optional)</label>
                        <input
                            style={styles.input}
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoChange}
                        />

                        {/* Photo Preview */}
                        {preview && (
                            <div style={styles.previewContainer}>
                                <img
                                    src={preview}
                                    alt="Pet preview"
                                    style={styles.preview}
                                />
                            </div>
                        )}

                        <button style={styles.button} type="submit">
                            Submit Request
                        </button>
                    </form>
                </div>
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
    formContainer: {
        display: 'flex',
        justifyContent: 'center',
        padding: '40px 16px',
    },
    card: {
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '500px',
    },
    title: {
        textAlign: 'center',
        color: '#2e7d32',
        marginBottom: '24px',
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
    textarea: {
        width: '100%',
        padding: '12px',
        marginBottom: '16px',
        borderRadius: '8px',
        border: '1px solid #ccc',
        fontSize: '14px',
        boxSizing: 'border-box',
        resize: 'vertical',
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
    error: {
        color: 'red',
        textAlign: 'center',
        marginBottom: '12px',
    },
    success: {
        color: 'green',
        textAlign: 'center',
        marginBottom: '12px',
    },
    previewContainer: {
        marginBottom: '16px',
        textAlign: 'center',
    },
    preview: {
        width: '200px',
        height: '200px',
        objectFit: 'cover',
        borderRadius: '12px',
        border: '2px solid #2e7d32',
    },
};

export default SubmitRequest;