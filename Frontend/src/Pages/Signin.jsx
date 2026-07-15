import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Signin = ({ setUser }) => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignin = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/auth/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token);
      setUser(data.user);
      navigate('/');
    } else {
      setError(data.message);
    }
  };

  return (
    <div className="max-w-md mx-auto my-20 bg-white border border-slate-200 p-8 rounded-3xl shadow-xl shadow-slate-100 space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-black tracking-tight text-slate-900">Welcome Back</h2>
        <p className="text-xs font-semibold text-slate-400">Access your integrated ledger vault</p>
      </div>
      {error && <p className="text-xs font-bold bg-rose-50 text-rose-600 p-3 rounded-xl border border-rose-100">{error}</p>}
      <form onSubmit={handleSignin} className="space-y-4">
        <input type="email" placeholder="Corporate or Personal Email" required className="w-full border border-slate-200 p-3 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <input type="password" placeholder="Security Token Key" required className="w-full border border-slate-200 p-3 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
        <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold shadow-md hover:bg-indigo-700 transition">Authenticate Account</button>
      </form>
      <div className="flex justify-between text-xs pt-2 font-bold text-slate-400">
        <Link to="/forgot-password" className="hover:text-indigo-600 transition-colors">Recover Key?</Link>
        <Link to="/signup" className="text-indigo-600 hover:underline">Create Sandbox Profile</Link>
      </div>
    </div>
  );
};

export default Signin;