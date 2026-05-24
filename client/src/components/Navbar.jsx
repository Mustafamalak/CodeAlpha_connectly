import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { 
    Zap, 
    Home, 
    Compass, 
    Users, 
    User, 
    LogOut, 
    LogIn, 
    UserPlus, 
    Menu, 
    X,
    FileText
} from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setMobileMenuOpen(false);
        navigate("/login");
    };

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    return (
        <header className="navbar-header">
            <div className="navbar-container">
                <Link to={user ? "/feed" : "/"} className="logo" onClick={closeMobileMenu}>
                    <Zap className="logo-icon" size={24} />
                    <span>Connectly</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="desktop-nav">
                    <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                        <Home size={18} />
                        <span>Home</span>
                    </NavLink>
                    {user && (
                        <>
                            <NavLink to="/feed" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                <FileText size={18} />
                                <span>Feed</span>
                            </NavLink>
                            <NavLink to="/explore" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                <Compass size={18} />
                                <span>Explore</span>
                            </NavLink>
                            <NavLink to="/network" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                <Users size={18} />
                                <span>Network</span>
                            </NavLink>
                        </>
                    )}
                </nav>

                <div className="auth-section">
                    {user ? (
                        <div className="user-profile-menu">
                            <Link to={`/profile/${user.id || user._id}`} className="profile-shortcut">
                                <img 
                                    src={user.avatar || "https://images.unsplash.com/photo-1511367461989-f85a21fda167"} 
                                    alt={user.name} 
                                    className="navbar-avatar" 
                                />
                                <span className="profile-name">{user.name}</span>
                            </Link>
                            <button onClick={handleLogout} className="btn-logout" title="Log Out">
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <div className="auth-buttons">
                            <Link to="/login" className="btn btn-secondary btn-login-nav">
                                <LogIn size={16} />
                                <span>Log In</span>
                            </Link>
                            <Link to="/signup" className="btn btn-primary btn-signup-nav">
                                <UserPlus size={16} />
                                <span>Join Now</span>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button className="mobile-menu-toggle" onClick={toggleMobileMenu} aria-label="Toggle navigation menu">
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Navigation Drawer */}
            {mobileMenuOpen && (
                <div className="mobile-nav-drawer">
                    <nav className="mobile-links">
                        <NavLink to="/" end className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"} onClick={closeMobileMenu}>
                            <Home size={20} />
                            <span>Home</span>
                        </NavLink>
                        {user ? (
                            <>
                                <NavLink to="/feed" className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"} onClick={closeMobileMenu}>
                                    <FileText size={20} />
                                    <span>Feed</span>
                                </NavLink>
                                <NavLink to="/explore" className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"} onClick={closeMobileMenu}>
                                    <Compass size={20} />
                                    <span>Explore Users</span>
                                </NavLink>
                                <NavLink to="/network" className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"} onClick={closeMobileMenu}>
                                    <Users size={20} />
                                    <span>My Network</span>
                                </NavLink>
                                <div className="mobile-user-details">
                                    <Link to={`/profile/${user.id || user._id}`} className="mobile-profile-link" onClick={closeMobileMenu}>
                                        <img 
                                            src={user.avatar || "https://images.unsplash.com/photo-1511367461989-f85a21fda167"} 
                                            alt={user.name} 
                                            className="mobile-avatar" 
                                        />
                                        <span>View Profile</span>
                                    </Link>
                                    <button onClick={handleLogout} className="btn btn-danger btn-mobile-logout">
                                        <LogOut size={16} />
                                        <span>Logout</span>
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="mobile-auth-buttons">
                                <Link to="/login" className="btn btn-secondary w-full" onClick={closeMobileMenu}>
                                    <LogIn size={16} />
                                    <span>Log In</span>
                                </Link>
                                <Link to="/signup" className="btn btn-primary w-full" onClick={closeMobileMenu}>
                                    <UserPlus size={16} />
                                    <span>Join Now</span>
                                </Link>
                            </div>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Navbar;
