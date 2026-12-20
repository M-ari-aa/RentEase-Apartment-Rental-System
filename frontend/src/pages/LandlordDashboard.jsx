import { useEffect, useState } from 'react';
import API from '../services/api';

function LandlordDashboard() {

    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    const [properties, setProperties] = useState([]);
    const [requests, setRequests] = useState([]);

    const [title, setTitle] = useState('');
    const [location, setLocation] = useState('');
    const [price, setPrice] = useState('');

    const [message, setMessage] = useState('');

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    // Get landlord's properties
    const getProperties = async () => {

        try {

            const response = await API.get('/properties');

            const myProperties = response.data.filter(
                property => property.landlord?._id === user.id
            );

            setProperties(myProperties);

        } catch (error) {

            console.log(error);

        }

    };

    // Get rental requests
    const getRequests = async () => {

        try {

            const response = await API.get(
                '/requests/my-properties',
                config
            );

            setRequests(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        getProperties();
        getRequests();

    }, []);

    // Add property
    const addProperty = async (e) => {

        e.preventDefault();

        try {

            const response = await API.post(
                '/properties',
                {
                    title,
                    location,
                    price: Number(price)
                },
                config
            );

            setMessage(response.data.message);

            setTitle('');
            setLocation('');
            setPrice('');

            getProperties();

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                'Unable to add property'
            );

        }

    };

    if (!user || user.role !== 'Landlord') {
        return <h2>Please login as a Landlord.</h2>;
    }

    return (

        <div className="dashboard">

            <h1>Landlord Dashboard</h1>

            <p>Welcome, {user.name}</p>

            {/* Add Property */}

            <div className="dashboard-form">

                <h2>Add New Property</h2>

                <form onSubmit={addProperty}>

                    <input
                        type="text"
                        placeholder="Property Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Monthly Price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        min="0"
                        required
                    />

                    <button type="submit">Add Property</button>

                </form>

                {message && <p>{message}</p>}

            </div>

            {/* My Properties */}

            <div className="dashboard-section">

                <h2>My Properties</h2>

                {properties.length === 0 ? (

                    <p>No properties added yet.</p>

                ) : (

                    properties.map(property => (

                        <div className="dashboard-card" key={property._id}>

                            <h3>{property.title}</h3>

                            <p>Location: {property.location}</p>

                            <p>Price: ₹{property.price}</p>

                        </div>

                    ))

                )}

            </div>

            {/* Rental Requests */}

            <div className="dashboard-section">

                <h2>Rental Requests</h2>

                {requests.length === 0 ? (

                    <p>No pending rental requests.</p>

                ) : (

                    requests.map(request => (

                        <div className="dashboard-card" key={request._id}>

                            <h3>{request.property?.title}</h3>

                            <p>
                                Tenant: {request.tenant?.name}
                            </p>

                            <p>
                                Email: {request.tenant?.email}
                            </p>

                            <p>
                                Status: {request.status}
                            </p>

                        </div>

                    ))

                )}

            </div>

        </div>

    );

}

export default LandlordDashboard;