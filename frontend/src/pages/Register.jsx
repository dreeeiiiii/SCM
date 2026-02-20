import { useState } from 'react';
import api from '../services/api'; // Ensure this is your custom axios instance
import { Link } from 'react-router-dom';
import { User, Mail, Lock, ArrowLeft, Loader2, CheckCircle, AlertTriangle } from 'lucide-react';

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      // Calls /api/v1/register/ 
      await api.post('register/', form);
      setStatus('success');
      // We do NOT redirect immediately so the user sees the "Check Email" message
    } catch (err) {
      setStatus('error');
      // Try to get the specific error message from Django
      const msg = err.response?.data?.username 
        ? "Username already exists." 
        : "Registration failed. Please check your connection.";
      setErrorMessage(msg);
    }
  };

  // --- SUCCESS STATE (After Registration) ---
  if (status === 'success') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative">
        <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md border border-slate-200 text-center">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-green-600 w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">Check Your Inbox</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            We've sent a verification link to <span className="font-bold text-slate-900">{form.email}</span>. 
            Please verify your account to access the SCM Engine.
          </p>
          <div className="space-y-3">
            <Link to="/login" className="block w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-all">
              Proceed to Login
            </Link>
            <button onClick={() => window.location.reload()} className="text-sm text-slate-400 font-bold hover:text-slate-600">
              Did't get it? Try again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- FORM STATE ---
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" 
           style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
      </div>

      <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold text-sm transition-colors z-10">
        <ArrowLeft size={16} /> Back to Home
      </Link>

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md border border-slate-200 relative z-10 overflow-hidden">
        
        {/* Top Accent */}
        <div className="h-2 bg-gradient-to-r from-blue-600 to-cyan-500 w-full"></div>

        <div className="p-10">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Get Started</h2>
            <p className="text-slate-500 font-medium text-sm mt-1">Join the intelligent logistics network.</p>
          </div>

          {status === 'error' && (
            <div className="mb-6 bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl text-sm font-bold flex items-center gap-3">
              <AlertTriangle size={18} />
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-5">
            
            {/* Username */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Username</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
                <input 
                  type="text" placeholder="johndoe" required
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 border border-slate-200 focus:border-blue-500 font-bold text-slate-900 transition-all placeholder:text-slate-400 placeholder:font-normal"
                  onChange={e => setForm({...form, username: e.target.value})}
                  disabled={status === 'loading'}
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Work Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
                <input 
                  type="email" placeholder="john@company.com" required
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 border border-slate-200 focus:border-blue-500 font-bold text-slate-900 transition-all placeholder:text-slate-400 placeholder:font-normal"
                  onChange={e => setForm({...form, email: e.target.value})}
                  disabled={status === 'loading'}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
                <input 
                  type="password" placeholder="Min. 8 characters" required
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 border border-slate-200 focus:border-blue-500 font-bold text-slate-900 transition-all placeholder:text-slate-400 placeholder:font-normal"
                  onChange={e => setForm({...form, password: e.target.value})}
                  disabled={status === 'loading'}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={status === 'loading'}
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-black hover:bg-slate-900 active:scale-[0.98] transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <><Loader2 className="animate-spin" /> Creating Account...</>
              ) : (
                'Create Account'
              )}
            </button>
          </form>
        </div>

        <div className="bg-slate-50 p-6 text-center border-t border-slate-100">
          <p className="text-sm text-slate-500 font-medium">
            Already a member? <Link to="/login" className="text-blue-600 font-black hover:underline">Log In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}