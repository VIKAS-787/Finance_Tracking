import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // Step 1: Request, Step 2: Verify
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/auth/signup-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (res.ok) setStep(2);
    else setError(data.message);
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/auth/signup-verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, otp })
    });
    const data = await res.json();
    if (res.ok) {
      navigate('/signin');
    } else {
      setError(data.message);
    }
  };

  return (
    <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Create Account</h2>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      
      {step === 1 ? (
        <form onSubmit={handleSendOtp} className="space-y-4">
          <input type="text" placeholder="Username" required className="w-full border p-2 rounded" value={form.username} onChange={e => setForm({...form, username: e.target.value})} />
          <input type="email" placeholder="Email" required className="w-full border p-2 rounded" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          <input type="password" placeholder="Password" required className="w-full border p-2 rounded" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-semibold">Send Verification OTP</button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="space-y-4">
          <p className="text-sm text-gray-600">Check terminal console for simulated OTP code.</p>
          <input type="text" placeholder="Enter 6-digit OTP" required className="w-full border p-2 rounded" value={otp} onChange={e => setOtp(e.target.value)} />
          <button type="submit" className="w-full bg-green-600 text-white py-2 rounded font-semibold">Verify & Sign Up</button>
        </form>
      )}
    </div>
  );
};

export default Signup;