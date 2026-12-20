function PropertyCard({ property, onRequest, user }) {

    return (
        <div className="property-card">

            <div className="property-image">
                🏠
            </div>

            <div className="property-info">

                <h3>{property.title}</h3>

                <p>📍 {property.location}</p>

                <h3 className="price">
                    ₹{property.price} / month
                </h3>

                <p>
                    Landlord: {property.landlord?.name}
                </p>

                {user && user.role === 'Tenant' && (
                    <button onClick={() => onRequest(property._id)}>
                        Request Rental
                    </button>
                )}

                {!user && (
                    <p className="login-message">
                        Login as Tenant to request this property.
                    </p>
                )}

            </div>

        </div>
    );
}

export default PropertyCard;