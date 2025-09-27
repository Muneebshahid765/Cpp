import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { verifyCode, resetSignupState } from '../state/reducer/verify'
import { useNavigate } from 'react-router-dom'
import "./Otp.css"

const Otp = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {isLoading, isSuccess, isError, errorMessage } = useSelector(state => state.verify);

    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    
    const handleChange = (e, index) => {
        const value = e.target.value;
        
        // Only allow numbers and empty string
        if (value === '' || /^[0-9]$/.test(value)) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);
            
            // Auto focus to next input if a digit is entered
            if (value && index < 5) {
                const nextInput = document.querySelector(`.otp-input:nth-child(${index + 2})`);
                if (nextInput) nextInput.focus();
            }
        }
    };

    const handleKeyDown = (e, index) => {
        // Handle backspace to move to previous input
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            const prevInput = document.querySelector(`.otp-input:nth-child(${index})`);
            if (prevInput) prevInput.focus();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const otpCode = otp.join('');
        if (otpCode.length === 6) {
            dispatch(verifyCode({ code: otpCode }));
        } else {
            alert('Please enter a complete 6-digit OTP');
        }
    };

    useEffect(() => {
        if (isSuccess) {
            navigate('/');
        }
        
        return () => {
            dispatch(resetSignupState());
        }
    }, [isSuccess, dispatch, navigate]);

    return (
        <div className="otp-body">
            <div className="otp-container">
                <h1>OTP Verification</h1>
                <p>We've sent a verification code to your email</p>
                
                {isError && <div className="error-message">{errorMessage}</div>}
                
                <form method="post" onSubmit={handleSubmit}>
                    <div className="otp-inputs">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                type="text"
                                className="otp-input"
                                maxLength="1"
                                value={digit}
                                pattern="[0-9]"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                onChange={(e) => handleChange(e, index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                disabled={isLoading}
                            />
                        ))}
                    </div>
                    
                    <button 
                        type="submit" 
                        className="verify-btn"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Verifying...' : 'Verify'}
                    </button>
                </form>
                
                <div className="resend">
                    Didn't receive code? <a href="#">Resend</a>
                </div>
            </div>
        </div>
    )
}

export default Otp