import { useState } from 'react';

interface AdminLoginProps {
  onNavigate: (view: 'katalog' | 'admin-dashboard') => void;
}

export default function AdminLogin({ onNavigate }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pesan, setPesan] = useState('');
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setPesan('');

    const authDTO = { email, password };

    try {
      const response = await fetch('http://localhost:8000/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authDTO),
      });

      if (response.ok) {
        const resultText = await response.text();
        if (resultText.includes("Berhasil")) {
           setIsError(false);
           setPesan('✅ Login Admin berhasil! Mengalihkan...');
           setTimeout(() => {
             onNavigate('admin-dashboard');
           }, 1000);
        } else {
           setIsError(true);
           setPesan('⚠️ ' + resultText);
        }
      } else {
        setIsError(true);
        setPesan('⚠️ Email atau Password salah.');
      }
    } catch (error) {
      setIsError(true);
      setPesan('🔌 Gagal terhubung ke server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 font-sans">
      
      <button 
        onClick={() => onNavigate('katalog')}
        className="absolute top-6 left-6 flex items-center text-gray-400 hover:text-white transition-colors font-medium"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        Ke Halaman Depan
      </button>

      <div className="bg-gray-800 p-8 md:p-10 rounded-3xl shadow-2xl w-full max-w-md border border-gray-700">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-white tracking-tight mb-2">Admin Panel</h2>
          <p className="text-gray-400 text-sm">Login khusus administrator</p>
        </div>
        
        {pesan && (
          <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${isError ? 'bg-red-900/30 text-red-400 border border-red-800' : 'bg-emerald-900/30 text-emerald-400 border border-emerald-800'}`}>
            {pesan}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-300">Email Admin</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 transition-all outline-none" placeholder="admin@toko.com"/>
          </div>
          
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-300">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 transition-all outline-none" placeholder="••••••••"/>
          </div>

          <button type="submit" disabled={isLoading} className="w-full mt-6 bg-indigo-600 text-white font-bold py-3.5 px-4 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-900/50 disabled:opacity-70">
            {isLoading ? 'Memeriksa...' : 'Login Admin'}
          </button>
        </form>
      </div>
    </div>
  );
}
