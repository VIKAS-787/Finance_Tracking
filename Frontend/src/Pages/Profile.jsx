import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = ({ setUser }) => {
  const [profile, setProfile] = useState({ username: '', email: '' });
  const [passwordForm, setPasswordForm] = useState({ oldPassword: '', newPassword: '' });
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetch('http://localhost:5000/api/auth/me', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setProfile({ username: data.username, email: data.email }))
    .catch(err => console.error(err));
  }, [token]);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/auth/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(passwordForm)
    });
    const data = await res.json();
    setMsg(data.message);
    if(res.ok) setPasswordForm({ oldPassword: '', newPassword: '' });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/signin');
  };

  return (
    <div className="max-w-xl mx-auto my-16 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
      <div className="bg-slate-900 text-white p-6">
        <h2 className="text-xl font-black">Account Parameters</h2>
        <p className="text-slate-400 text-xs mt-1">Manage credentials and local profile configuration</p>
      </div>

      <div className="p-8 space-y-8">
        <div className="grid grid-cols-1 gap-4 text-sm bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div className="flex justify-between border-b border-slate-200/60 pb-2"><span className="font-bold text-slate-400">Username</span> <span className="font-semibold text-slate-800">{profile.username}</span></div>
          <div className="flex justify-between border-b border-slate-200/60 pb-2"><span className="font-bold text-slate-400">Email Address</span> <span className="font-semibold text-slate-800">{profile.email}</span></div>
          <div className="flex justify-between"><span className="font-bold text-slate-400">Password Encryption</span> <span className="font-mono text-slate-400">••••••••••••</span></div>
        </div>

        <form onSubmit={handleChangePassword} className="space-y-4 pt-4 border-t border-slate-100">
          <h3 className="text-md font-black text-slate-900">Modify Security Key</h3>
          {msg && <p className="text-xs font-semibold bg-indigo-50 border border-indigo-100 p-2.5 text-indigo-700 rounded-lg">{msg}</p>}
          <input type="password" placeholder="Current Password" required className="w-full border border-slate-200 p-3 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition" value={passwordForm.oldPassword} onChange={e => setPasswordForm({...passwordForm, oldPassword: e.target.value})} />
          <input type="password" placeholder="New Target Password" required className="w-full border border-slate-200 p-3 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition" value={passwordForm.newPassword} onChange={e => setPasswordForm({...passwordForm, newPassword: e.target.value})} />
          <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl text-sm font-bold shadow-md hover:bg-indigo-700 transition">Save Changes</button>
        </form>

        <button onClick={handleLogout} className="w-full bg-slate-100 text-slate-700 py-3 rounded-xl text-sm font-bold border border-slate-200 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100 transition">
          Terminate Session (Logout)
        </button>
      </div>
    </div>
  );
};

export default Profile;