import { useEffect, useState } from 'react';
import API from '../services/api';
import PropertyCard from '../components/PropertyCard';

function Home() {

    const [properties, setProperties] = useState([]);
    const [location, setLocation] = useState('');
    const [maxPrice, setMaxPrice] = useState('');

    const [message, setMessage] = useState('');

    const user = JSON.parse(localStorage.getItem('user'));
    const token = localStorage.getItem('token');

    const getProperties = async () => {

        try {

            const response = await API.get('/properties');

            setProperties(response.data);

        } catch (error) {

            console.log(error);
            setMessage('Unable to load properties');

        }

    };

    useEffect(() => {
        getProperties();
    }, []);

    const requestRental = async (propertyId) => {

        try {

            const response = await API.post(
                '/requests',
                { propertyId },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

        } catch (error) {

            alert(
                error.response?.data?.message ||
                'Rental request failed'
            );

        }

    };

    const filteredProperties = properties.filter(property => {

        const locationMatch = property.location
            .toLowerCase()
            .includes(location.toLowerCase());

        const priceMatch = maxPrice === '' ||
            property.price <= Number(maxPrice);

        return locationMatch && priceMatch;

    });

    return (

        <div className="home">

            <section className="hero">

                <h1>Find Your Perfect Home</h1>

                <p>Discover apartments that match your needs.</p>

                <div className="search-box">

                    <input
                        type="text"
                        placeholder="Search by location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />

                    <input
                        type="number"
                        placeholder="Maximum price"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                    />

                </div>

            </section>

            <section className="property-section">

                <h2>Available Properties</h2>

                {message && <p>{message}</p>}

                <div className="property-grid">

                    {filteredProperties.length > 0 ? (

                        filteredProperties.map(property => (

                            <PropertyCard
                                key={property._id}
                                property={property}
                                user={user}
                                onRequest={requestRental}
                            />

                        ))

                    ) : (

                        <p>No properties found.</p>

                    )}

                </div>

            </section>

        </div>

    );

}

export default Home;