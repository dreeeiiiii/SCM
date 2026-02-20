import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Verify() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('verifying');
  const navigate = useNavigate();

  useEffect(() => {
    const username = searchParams.get('username');
    if (username) {
      api.post('verify-email/', { username })
        .then(() => setStatus('success'))
        .catch(() => setStatus('error'));
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="bg-white p-10 rounded-3xl shadow-xl text-center max-w-sm">
        {status === 'verifying' && <p className="animate-pulse font-bold">Verifying your engine access...</p>}
        {status === 'success' && (
          <>
            <h2 className="text-2xl font-black text-green-600 mb-4">Account Verified!</h2>
            <button onClick={() => navigate('/login')} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold">Go to Login</button>
          </>
        )}
        {status === 'error' && <p className="text-red-500 font-bold">Verification link expired or invalid.</p>}
      </div>
    </div>
  );
}