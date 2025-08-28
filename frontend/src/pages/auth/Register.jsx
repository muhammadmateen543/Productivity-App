import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      navigate('/login');
    } catch (error) {
      setErr(error.response?.data?.message || error.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dashboard text-white p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md bg-gray-900/30 p-8 rounded-2xl card-glass">
        <h2 className="text-2xl mb-4 font-semibold">Create account</h2>
        {err && <div className="bg-red-600/60 p-2 rounded mb-3">{err}</div>}
        <input name="name" value={form.name} onChange={onChange} required placeholder="Full name" className="w-full p-3 mb-3 rounded bg-transparent border border-white/10" />
        <input name="email" value={form.email} onChange={onChange} required placeholder="Email" className="w-full p-3 mb-3 rounded bg-transparent border border-white/10" />
        <input name="password" type="password" value={form.password} onChange={onChange} required placeholder="Password" className="w-full p-3 mb-4 rounded bg-transparent border border-white/10" />
        <button className="w-full p-3 rounded bg-indigo-600">Register</button>
      </form>
    </div>
  );
}
