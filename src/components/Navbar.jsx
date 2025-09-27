import React,{ useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser } from '../state/reducer/fetchuser.js';
import { logoutCode, resetLogoutState } from "../state/reducer/logout.js"
import "./Navbar.css";
import Search from './Search';

const Navbar = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const location = useLocation();
    const [showDropdown, setShowDropdown] = useState(false);
    const { isSuccess, isLoading } = useSelector(state => state.logout);
    
    const showSearch = location.pathname === '/' || location.pathname === '/product';
    const { user } = useSelector(state => state.user);
    const authToken = localStorage.getItem('token');
    const isAdmin = user?.role === "admin";

    useEffect(() => {
        if (authToken && !user) {
            dispatch(fetchUser());
        }
    }, [dispatch, authToken, user]);

    useEffect(() => {
        // Close dropdown when clicking anywhere outside
        const handleClickOutside = (e) => {
            if (!e.target.closest('.profile-dropdown')) {
                setShowDropdown(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);
    
    useEffect(() => {
        if (isSuccess) {
            // Clear user state when logout is successful
            dispatch({ type: 'user/clearUser' });
            dispatch(resetLogoutState());
            navigate('/');
        }
    }, [isSuccess, dispatch, navigate]);

    const handleLogout = () => {
        dispatch(logoutCode());
    };

    const toggleDropdown = (e) => {
        e.stopPropagation();
        setShowDropdown(!showDropdown);
    };

    const handleProfileClick = (e) => {
        e.preventDefault();
        setShowDropdown(false);
        navigate('/profile');
    };

    // Only show user-specific content if token exists AND user is loaded
    const isAuthenticated = authToken && user;

    return (
        <header>
            <nav id="navbar">
                <div className="nav-container">
                    <div className="nav-logo">
                        <Link to="/">E-Shop</Link>
                    </div>

                    <ul className="nav-links">
                        <li><Link to="/">Home</Link></li> 
                        <li><Link to="/product">Products</Link></li>
                        {isAuthenticated && isAdmin && (
                            <li><Link to="/additem">Add Item <i className="fas fa-shopping-cart"></i></Link></li>
                        )}
                    </ul>

                    {showSearch && (
                        <div className="nav-search">
                            <Search/>
                        </div>
                    )}
                    
                    <div className="nav-auth">
                        {isAuthenticated ? (
                            <div className="profile-dropdown">
                                <div className="profile-icon" onClick={toggleDropdown}>
                                    <i className="fas fa-user-circle"></i>
                                    {user?.name && <span className="profile-name">{user.name.split(' ')[0]}</span>}
                                </div>
                                {showDropdown && (
                                    <div className="dropdown-menu">
                                        <Link to="/profile" onClick={handleProfileClick} className="dropdown-item">
                                            <i className="fas fa-user"></i> Profile
                                        </Link>
                                        <Link to="/orders" className="dropdown-item">
                                            <i className="fas fa-shopping-bag"></i> My Orders
                                        </Link>
                                        {isAdmin && (
                                            <Link to="/admin" className="dropdown-item">
                                                <i className="fas fa-cog"></i> Admin Panel
                                            </Link>
                                        )}
                                        <Link to="/settings" className="dropdown-item">
                                            <i className="fas fa-cog"></i> Settings
                                        </Link>
                                        <div className="dropdown-divider"></div>
                                
                                        <button className="dropdown-item logout-item" id="logout"
                                            disabled={isLoading}
                                            onClick={handleLogout}>
                                            <i className="fas fa-sign-out-alt"></i> 
                                            {isLoading ? 'Logging out...' : 'Logout'}
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-login">Login</Link>
                                <Link to="/sign" className="btn btn-signup">Sign Up</Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;