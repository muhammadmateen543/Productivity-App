import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { useAuth } from '../../state/auth';

export default function Login() {
  const { setToken, setUser } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', form);
      // backend variant: either { token } or user object with token
      const token = res.data.token || res.data?.token;
      const user = res.data.user || { email: form.email };
      setToken(token);
      setUser(user);
      navigate('/');
    } catch (error) {
      setErr(error.response?.data?.message || error.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dashboard text-white p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md bg-gray-900/30 p-8 rounded-2xl card-glass">
        <h2 className="text-2xl mb-4 font-semibold">Sign in</h2>
        {err && <div className="bg-red-600/60 p-2 rounded mb-3">{err}</div>}
        <input name="email" value={form.email} onChange={onChange} required placeholder="Email" className="w-full p-3 mb-3 rounded bg-transparent border border-white/10" />
        <input name="password" type="password" value={form.password} onChange={onChange} required placeholder="Password" className="w-full p-3 mb-4 rounded bg-transparent border border-white/10" />
        <button className="w-full p-3 rounded bg-indigo-600">Login</button>
        <div className="mt-3 text-sm opacity-70">Don't have an account? <Link to="/register" className="text-indigo-400">Register</Link></div>
      </form>
    </div>
  );
}
