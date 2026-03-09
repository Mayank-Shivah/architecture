import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Loginmodal.scss';

export default function LoginModal({ isOpen = true, onClose = () => {} }) {
    const navigate = useNavigate();
    const [step, setStep] = useState('phone'); // 'phone' | 'otp'
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleSendOtp = () => {
        if (!phone.trim()) return;
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep('otp');
        }, 1200);
    };

    const handleOtpChange = (val, idx) => {
        const cleaned = val.replace(/\D/, '');
        const next = [...otp];
        next[idx] = cleaned;
        setOtp(next);
        if (cleaned && idx < 5) {
            document.getElementById(`otp-${idx + 1}`)?.focus();
        }
    };

    const handleOtpKeyDown = (e, idx) => {
        if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
            document.getElementById(`otp-${idx - 1}`)?.focus();
        }
    };

    const handleVerify = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            onClose?.();
            navigate('/my-account');
        }, 1000);
    };

    return (
        <div className="lm-overlay" onClick={onClose}>
            <div className="lm-modal" onClick={e => e.stopPropagation()}>

                {/* Logo */}
                <div className="lm-logo">
                 <a href="/" >
                 <img src="/images/logobgremove.png" className="img-fluid"/>
                 </a>
                </div>

                {step === 'phone' ? (
                    <>
                        <h2 className="lm-title">Login</h2>
                       
 <p className="lm-subtitle">Login with mobile number</p>
                        <div className="lm-input-wrap">
                            
                            {/* <span className="lm-prefix">+91</span> */}
                            <input
                                className="lm-input"
                                type="tel"
                                placeholder="123 456 7890"
                                maxLength={10}
                                value={phone}
                                onChange={e => setPhone(e.target.value.replace(/\D/, ''))}
                                onKeyDown={e => e.key === 'Enter' && handleSendOtp()}
                            />
                        </div>

                        <p className="lm-hint">We will send you one time password (OTP)</p>

                        <button
                            className={`lm-btn ${loading ? 'loading' : ''}`}
                            onClick={handleSendOtp}
                            disabled={loading || phone.length < 10}
                        >
                            {loading ? (
                                <span className="lm-spinner" />
                            ) : (
                                <>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                        <rect x="3" y="11" width="18" height="11" rx="2" stroke="white" strokeWidth="2"/>
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                                    </svg>
                                    Send OTP
                                </>
                            )}
                        </button>
                    </>
                ) : (
                    <>
                        <h2 className="lm-title">Verify OTP</h2>
                        <p className="lm-subtitle">
                            Enter the 6-digit OTP sent to<br />
                            <strong>+91 {phone}</strong>
                        </p>

                        <div className="lm-otp-row">
                            {otp.map((digit, idx) => (
                                <input
                                    key={idx}
                                    id={`otp-${idx}`}
                                    className="lm-otp-box"
                                    type="tel"
                                    maxLength={1}
                                    value={digit}
                                    onChange={e => handleOtpChange(e.target.value, idx)}
                                    onKeyDown={e => handleOtpKeyDown(e, idx)}
                                />
                            ))}
                        </div>

                        <p className="lm-hint">
                            Didn't receive?{' '}
                            <button className="lm-resend" onClick={() => setStep('phone')}>
                                Change number
                            </button>
                        </p>

                        <button
                            className={`lm-btn ${loading ? 'loading' : ''}`}
                            onClick={handleVerify}
                            disabled={loading || otp.join('').length < 6}
                        >
                            {loading ? (
                                <span className="lm-spinner" />
                            ) : (
                                <>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                        <path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                    Verify & Login
                                </>
                            )}
                        </button>
                    </>
                )}

            
            </div>
        </div>
    );
}