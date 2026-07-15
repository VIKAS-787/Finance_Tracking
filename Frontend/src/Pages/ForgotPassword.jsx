import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [step, setStep] = useState(1);
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleRequest = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/auth/forgot-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json();
    setMsg(data.message);
    if(res.ok) setStep(2);
  };

  const handleReset = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/auth/forgot-reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp, newPassword })
    });
    const data = await res.json();
    setMsg(data.message);
    if(res.ok) setTimeout(() => navigate('/signin'), 2000);
  };

  return (
    <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-lg shadow-md space-y-4">
      <h2 className="text-2xl font-bold text-center">Reset Password</h2>
      {msg && <p className="text-blue-600 text-sm text-center">{msg}</p>}
      {step === 1 ? (
        <form onSubmit={handleRequest} className="space-y-4">
          <input type="email" placeholder="Enter verified email" required className="w-full border p-2 rounded" value={email} onChange={e => setEmail(e.target.value)} />
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-semibold">Get Verification Code</button>
        </form>
      ) : (
        <form onSubmit={handleReset} className="space-y-4">
          <input type="text" placeholder="6-digit OTP" required className="w-full border p-2 rounded" value={otp} onChange={e => setOtp(e.target.value)} />
          <input type="password" placeholder="New Password" required className="w-full border p-2 rounded" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
          <button type="submit" className="w-full bg-green-600 text-white py-2 rounded font-semibold">Change Password</button>
        </form>
      )}
    </div>
  );
};

export default ForgotPassword;