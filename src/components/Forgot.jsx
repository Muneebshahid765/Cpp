import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { resetSignupState, forgotUser } from '../state/reducer/forgot';
import "./Forgot.css";

const Forgot = () => {
    const dispatch = useDispatch();
    // Removed unused 'navigate' import as navigation is not needed here
    const { isLoading, isSuccess, isError, error } = useSelector(state => state.forgot);
    const [emailData, setEmailData] = useState({ email: "" });

    const onchange = (e) => {
        setEmailData({ ...emailData, [e.target.name]: e.target.value });
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(forgotUser(emailData));
    }
    
    // This useEffect is to clean up the state when the component unmounts.
    useEffect(() => {
        return () => {
            dispatch(resetSignupState());
        }
    }, [dispatch]);

    return (
        <div className="forgot-body">
            <form className="subscription-form" onSubmit={handleSubmit} method="POST">
                <h2 className="form-title">Password Reset</h2>

                {/* Show the form only if the success message isn't being displayed */}
                {!isSuccess ? (
                    <div className="input-group">
                        <input
                            type="email"
                            className="email-input"
                            name="email"
                            value={emailData.email}
                            placeholder="Enter your email address"
                            onChange={onchange}
                            required
                            disabled={isLoading}
                        />
                        <button type="submit" className="submit-btn" disabled={isLoading}>
                            {isLoading ? 'Sending...' : 'Send Reset Link'}
                        </button>
                    </div>
                ) : (
                    <div className="success-message-container">
                        <p className="success-message">Success! If an account with that email exists, a password reset link has been sent.</p>
                    </div>
                )}
                
                {isError && <p className="error-message">{error}</p>}
                
                <p className="form-note">We'll send a password reset link to your registered email address.</p>
            </form>
        </div>
    )
}

export default Forgot;