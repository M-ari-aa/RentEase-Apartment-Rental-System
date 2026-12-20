// import { Link } from 'react-router-dom';

// function Navbar() {
//     return (
//         <nav>
//             <h2>RentEase</h2>

//             <div>
//                 <Link to="/">Home</Link>
//                 <Link to="/login">Login</Link>
//                 <Link to="/register">Register</Link>
//             </div>
//         </nav>
//     );
// }

// export default Navbar;



import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
        window.location.reload();
    };

    return (
        <nav className="navbar">
            <Link to="/" className="brand">
                <span className="brand-icon">⌂</span>
                <span>Rent<span className="brand-highlight">Ease</span></span>
            </Link>

            <div className="nav-links">
                <Link to="/" className="nav-item">Home</Link>

                {user?.role === 'Landlord' && (
                    <Link to="/landlord" className="nav-item">
                        Dashboard
                    </Link>
                )}

                {!user ? (
                    <>
                        <Link to="/login" className="nav-item">Login</Link>
                        <Link to="/register" className="nav-register">
                            Get Started
                        </Link>
                    </>
                ) : (
                    <>
                        <span className="welcome-user">
                            Hi, {user.name}
                        </span>
                        <button className="logout-btn" onClick={logout}>
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;