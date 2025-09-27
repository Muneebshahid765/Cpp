import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUser, clearUser} from '../state/reducer/fetchuser.js';
import { updateuser,setuser} from '../state/reducer/updateuser.js';
import { useNavigate } from 'react-router-dom';
import './ProfilePage.css';

const ProfilePage = () => {
 const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector(state => state.user);
  const {isSuccess } = useSelector(state => state.updateuser);
  const authToken = localStorage.getItem('token');
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState({name:''}); // Changed to string

  useEffect(() => {
    if (authToken && !user) {
      dispatch(fetchUser());
    }
  }, [dispatch, authToken, user]);

  useEffect(() => {
    if (user) {
      setEditedName(user.name); 
    }
  }, [user]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(setuser()); 
      dispatch(fetchUser()); // Refresh user data
    }
  }, [isSuccess, dispatch]);

  const handleLogout = () => {
    dispatch(clearUser());
    navigate('/');
  };

  const handleEdit = (e) => {
    e.preventDefault();
    setIsEditing(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editedName.trim() !== '' && editedName !== user.name) {
      dispatch(updateuser({ id: user.id, name: editedName }));
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedName(user.name); // Revert to original name
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="spinner"></div>
        <p>Loading your profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-error">
        <p>Error loading profile: {error}</p>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-not-found">
        <p>No user data found. Please log in.</p>
        <button onClick={() => navigate('/login')}>Go to Login</button>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>My Profile</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      <div className="profile-content">
        <div className="profile-info">
          <div className="profile-avatar">
            {user.name.charAt(0).toUpperCase()}
          </div>
          
          <div className="profile-details">
            {!isEditing ? (
              <h2>{user.name}</h2>
            ) : (
              <div className="edit-name-container">
                <input
                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="name-input"
                />
                <div className="edit-buttons">
                  <button onClick={handleSave} className="save-btn">Save</button>
                  <button onClick={handleCancel} className="cancel-btn">Cancel</button>
                </div>
              </div>
            )}
            <p className="profile-email">{user.email}</p>
            <p className={`profile-status ${user.isVerified ? 'verified' : 'unverified'}`}>
              {user?.isVerified ? 'Verified Account' : 'Account Not Verified'}
            </p>
            <p className="profile-role">Role: {user.role}</p>
          </div>
        </div>

        <div className="profile-actions">
          {!isEditing ? (
            <button className="action-btn edit-profile" onClick={handleEdit}>
              Edit Profile
            </button>
          ) : null}
          {!user.isVerified && (
            <button className="action-btn verify-email">Verify Email</button>
          )}
        </div>

        <div className="profile-stats">
          <div className="stat-card">
            <h3>Orders</h3>
            <p>12</p>
          </div>
          <div className="stat-card">
            <h3>Wishlist</h3>
            <p>5</p>
          </div>
          <div className="stat-card">
            <h3>Member Since</h3>
            <p>{new Date().toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;