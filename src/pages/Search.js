import React, { useState } from 'react';
import { searchPets } from '../services/api';
import { useNavigate } from 'react-router-dom';

function Search() {
    const navigate = useNavigate();
    const [filters, setFilters] = useState({
        pet_type: '',
        breed: '',
        color: '',
        location: '',
        request_type: ''
    });
    const [results, setResults] = useState([]);
    const [searched, setSearched] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await searchPets(filters);
            setResults(response.data);
            setSearched(true);
        } catch (err) {
            console.error('Search failed:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleClear = () => {
        setFilters({
            pet_type: '',
            breed: '',
            color: '',
            location: '',
            request_type: ''
        });
        setResults([]);
        setSearched(false);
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
                <h2 style={styles.sectionTitle}>🔍 Search Lost & Found Pets</h2>

                {/* Search Form */}
                <div style={styles.searchCard}>
                    <form onSubmit={handleSearch}>
                        <div style={styles.formGrid}>
                            <div>
                                <label style={styles.label}>Request Type</label>
                                <select
                                    style={styles.input}
                                    name="request_type"
                                    onChange={handleChange}
                                    value={filters.request_type}
                                >
                                    <option value="">All</option>
                                    <option value="Lost">Lost</option>
                                    <option value="Found">Found</option>
                                </select>
                            </div>
                            <div>
                                <label style={styles.label}>Pet Type</label>
                                <input
                                    style={styles.input}
                                    type="text"
                                    name="pet_type"
                                    placeholder="e.g. Dog, Cat"
                                    onChange={handleChange}
                                    value={filters.pet_type}
                                />
                            </div>
                            <div>
                                <label style={styles.label}>Breed</label>
                                <input
                                    style={styles.input}
                                    type="text"
                                    name="breed"
                                    placeholder="e.g. Labrador"
                                    onChange={handleChange}
                                    value={filters.breed}
                                />
                            </div>
                            <div>
                                <label style={styles.label}>Color</label>
                                <input
                                    style={styles.input}
                                    type="text"
                                    name="color"
                                    placeholder="e.g. Brown"
                                    onChange={handleChange}
                                    value={filters.color}
                                />
                            </div>
                            <div>
                                <label style={styles.label}>Location</label>
                                <input
                                    style={styles.input}
                                    type="text"
                                    name="location"
                                    placeholder="e.g. Hyderabad"
                                    onChange={handleChange}
                                    value={filters.location}
                                />
                            </div>
                        </div>
                        <div style={styles.buttonRow}>
                            <button style={styles.searchButton} type="submit">
                                🔍 Search
                            </button>
                            <button
                                style={styles.clearButton}
                                type="button"
                                onClick={handleClear}
                            >
                                ✕ Clear
                            </button>
                        </div>
                    </form>
                </div>

                {/* Results */}
                {loading && <p style={styles.loading}>Searching...</p>}

                {searched && !loading && (
                    <div>
                        <h3 style={styles.resultsTitle}>
                            {results.length} result{results.length !== 1 ? 's' : ''} found
                        </h3>
                        {results.length === 0 ? (
                            <p style={styles.noResults}>
                                No pets found matching your search. Try different filters!
                            </p>
                        ) : (
                            <div style={styles.grid}>
                                {results.map((pet) => (
                                    <div key={pet.id} style={styles.card}>
                                        {/* Pet Photo */}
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
                                            <div style={styles.cardTop}>
                                                <h3 style={styles.petType}>{pet.pet_type}</h3>
                                                <span style={{
                                                    ...styles.badge,
                                                    backgroundColor: pet.request_type === 'Lost' ? '#ffcdd2' : '#c8e6c9',
                                                    color: pet.request_type === 'Lost' ? '#c62828' : '#2e7d32',
                                                }}>
                                                    {pet.request_type}
                                                </span>
                                            </div>
                                            <p style={styles.detail}>🐾 Breed: {pet.breed}</p>
                                            <p style={styles.detail}>🎨 Color: {pet.color}</p>
                                            <p style={styles.detail}>📍 Location: {pet.location}</p>
                                            <p style={styles.detail}>📞 Contact: {pet.contact_info}</p>
                                            {pet.description && (
                                                <p style={styles.detail}>📝 {pet.description}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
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
    searchCard: {
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '32px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        marginBottom: '32px',
    },
    formGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '16px',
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
        padding: '10px',
        borderRadius: '8px',
        border: '1px solid #ccc',
        fontSize: '14px',
        boxSizing: 'border-box',
    },
    buttonRow: {
        display: 'flex',
        gap: '16px',
        justifyContent: 'center',
        marginTop: '8px',
    },
    searchButton: {
        padding: '12px 32px',
        backgroundColor: '#2e7d32',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
    clearButton: {
        padding: '12px 32px',
        backgroundColor: '#fff',
        color: '#c62828',
        border: '2px solid #c62828',
        borderRadius: '8px',
        fontSize: '16px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
    resultsTitle: {
        color: '#2e7d32',
        marginBottom: '16px',
    },
    noResults: {
        textAlign: 'center',
        color: '#666',
        fontSize: '16px',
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
    loading: {
        textAlign: 'center',
        color: '#666',
        fontSize: '18px',
    },
};

export default Search;