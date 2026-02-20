import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, User, Loader2, ArrowLeft, LayoutDashboard, AlertCircle } from 'lucide-react';

export default function Login() {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Direct axios call is correct here (we don't have a token yet)
      const res = await axios.post('http://127.0.0.1:8000/api/token/', credentials);
      
      // Store tokens securely
      localStorage.setItem('access_token', res.data.access);
      localStorage.setItem('refresh_token', res.data.refresh);
      
      // Redirect to the Dashboard
      navigate('/app'); 
    } catch {
      setError('Invalid credentials. Please check your username and password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background Decor (Grid Pattern) */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" 
           style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
      </div>

      {/* Back to Home Link */}
      <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold text-sm transition-colors z-10">
        <ArrowLeft size={16} /> Back to Home
      </Link>

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden relative z-10">
        
        {/* Top Accent Line */}
        <div className="h-2 bg-gradient-to-r from-blue-600 to-indigo-600 w-full"></div>

        <div className="p-10">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 border border-blue-100 shadow-sm">
              <LayoutDashboard size={24} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Welcome Back</h2>
            <p className="text-slate-500 text-sm font-medium">Enter your credentials to access the engine.</p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-6 flex items-start gap-3 bg-red-50 border border-red-100 p-4 rounded-xl text-red-600 text-sm font-bold animate-pulse">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Username</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="Enter your username" 
                  required
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 border border-slate-200 focus:border-blue-500 font-medium text-slate-900 transition-all placeholder:text-slate-400"
                  onChange={e => setCredentials({...credentials, username: e.target.value})}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  required
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 border border-slate-200 focus:border-blue-500 font-medium text-slate-900 transition-all placeholder:text-slate-400"
                  onChange={e => setCredentials({...credentials, password: e.target.value})}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="pt-2">
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-lg hover:bg-blue-600 active:scale-[0.98] transition-all shadow-lg shadow-slate-900/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" /> Authenticating...
                  </>
                ) : (
                  'Login to Dashboard'
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-6 text-center border-t border-slate-100">
          <p className="text-sm text-slate-500 font-medium">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600 font-black hover:underline">
              Request Access
            </Link>
          </p>
        </div>
      </div>
      
      <p className="mt-8 text-xs text-slate-400 font-medium">
        &copy; 2026 SCM Engine. Secure Enterprise Login.
      </p>
    </div>
  );
}