import { useState } from 'react';

interface LoginProps {
  onNavigate: (view: 'katalog' | 'login' | 'register') => void;
}

export default function Login({ onNavigate }: LoginProps) {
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
      const response = await fetch('http://localhost:8000/api/pelanggan/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authDTO),
      });

      if (response.ok) {
        // Backend sekarang mengembalikan object Pelanggan (JSON) saat sukses
        const pelanggan = await response.json();
        
        // Simpan ID Pelanggan di LocalStorage
        localStorage.setItem('idPelanggan', String(pelanggan.id));

        setIsError(false);
        setPesan(`✅ Selamat datang kembali, ${pelanggan.nama}! Mengalihkan...`);
        
        setTimeout(() => {
          onNavigate('katalog');
        }, 1500);
      } else {
        const errorText = await response.text();
        setIsError(true);
        setPesan(`⚠️ ${errorText}`);
      }
    } catch (error) {
      setIsError(true);
      setPesan('🔌 Gagal terhubung ke server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex font-sans">
      
      {/* Kiri: Bagian Landscape Image/Gradient */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700 relative items-center justify-center overflow-hidden">
        {/* Dekorasi Visual */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-300 opacity-20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 text-center px-12 text-white">
          <h1 className="text-5xl font-black mb-6 tracking-tight">TokoKuy.</h1>
          <p className="text-xl font-medium text-indigo-100 mb-8 leading-relaxed">
            Temukan berbagai produk berkualitas<br/>dengan harga terbaik setiap harinya.
          </p>
          <div className="inline-flex items-center gap-3 bg-white/10 px-6 py-3 rounded-2xl backdrop-blur-md border border-white/20">
            <svg className="w-6 h-6 text-yellow-300" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            <span className="font-bold">#1 Pilihan Pelanggan</span>
          </div>
        </div>
      </div>

      {/* Kanan: Bagian Form Login */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-16 relative bg-gray-50/50">
        
        {/* Tombol Kembali ke Katalog */}
        <button 
          onClick={() => onNavigate('katalog')}
          className="absolute top-8 left-8 flex items-center text-gray-500 hover:text-indigo-600 transition-colors font-medium bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Kembali
        </button>

        <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100">
          <div className="mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Selamat Datang 👋</h2>
            <p className="text-gray-500">Silakan login ke akun Anda untuk melanjutkan</p>
          </div>
          
          {pesan && (
            <div className={`mb-8 p-4 rounded-xl text-sm font-semibold flex items-start gap-3 ${isError ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'}`}>
              {isError ? (
                <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              ) : (
                <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              )}
              {pesan}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none font-medium text-gray-800" 
                placeholder="contoh@email.com"
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-gray-700">Password</label>
                <a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-800">Lupa Password?</a>
              </div>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
                className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none font-medium text-gray-800" 
                placeholder="••••••••"
              />
            </div>

            <button 
              type="submit" 
              disabled={isLoading} 
              className="w-full mt-2 bg-indigo-600 text-white font-bold py-4 px-4 rounded-xl hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-500/30 transition-all flex justify-center items-center shadow-[0_8px_20px_rgb(79,70,229,0.25)] disabled:opacity-70 disabled:shadow-none hover:-translate-y-0.5 active:translate-y-0"
            >
              {isLoading ? (
                 <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              ) : 'Login Sekarang'}
            </button>
          </form>

          <p className="text-center mt-8 text-sm font-medium text-gray-500">
            Belum punya akun?{' '}
            <button onClick={() => onNavigate('register')} className="text-indigo-600 font-bold hover:text-indigo-800 underline decoration-2 underline-offset-4">
              Daftar di sini
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}