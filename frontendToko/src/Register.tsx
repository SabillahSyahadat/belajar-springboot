import { useState } from 'react';

// Mendefinisikan prop agar komponen ini bisa menerima perintah pindah halaman
interface RegisterProps {
  onNavigate: (view: 'katalog' | 'login' | 'register') => void;
}

export default function Register({ onNavigate }: RegisterProps) {
  // State untuk menyimpan inputan pengguna
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [nomorTelepon, setNomorTelepon] = useState('');
  const [password, setPassword] = useState('');

  // State untuk menampilkan notifikasi UI
  const [pesan, setPesan] = useState('');
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setPesan('');

    const dataPelanggan = {
      nama: nama,
      email: email,
      nomorTelepon: nomorTelepon,
      password: password // Pastikan entitas Pelanggan di Spring Boot sudah memiliki field password
    };

    try {
      const response = await fetch('http://localhost:8000/api/pelanggan/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataPelanggan),
      });

      if (response.status === 201) {
        setIsError(false);
        setPesan('🎉 Akun berhasil dibuat! Silakan login.');
        // Kosongkan form setelah sukses
        setNama(''); 
        setEmail(''); 
        setNomorTelepon(''); 
        setPassword('');
      } else if (response.status === 400) {
        const errorText = await response.text();
        setIsError(true);
        setPesan('⚠️ ' + errorText);
      } else {
        setIsError(true);
        setPesan('⚠️ Terjadi kesalahan pada server.');
      }
    } catch (error) {
      setIsError(true);
      setPesan('🔌 Gagal terhubung ke server. Pastikan Spring Boot menyala.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-blue-100 flex items-center justify-center p-4 font-sans relative">
      
      {/* Tombol Kembali ke Katalog (Pojok Kiri Atas) */}
      <button 
        onClick={() => onNavigate('katalog')}
        className="absolute top-6 left-6 flex items-center text-gray-600 hover:text-indigo-600 transition-colors font-medium"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Kembali
      </button>

      <div className="bg-white/80 backdrop-blur-lg p-8 md:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] w-full max-w-md transform transition-all">
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">Buat Akun</h2>
          <p className="text-gray-500 mt-2 text-sm">Daftar sekarang untuk mulai berbelanja</p>
        </div>
        
        {/* Notifikasi Pesan Sukses / Error */}
        {pesan && (
          <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${isError ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-emerald-50 text-emerald-600 border border-emerald-200'}`}>
            {pesan}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-5">
          
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Nama Lengkap</label>
            <input 
              type="text" 
              value={nama} 
              onChange={(e) => setNama(e.target.value)} 
              required 
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all outline-none" 
              placeholder="John Doe"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all outline-none" 
              placeholder="contoh@email.com"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Nomor Telepon</label>
            <input 
              type="text" 
              value={nomorTelepon} 
              onChange={(e) => setNomorTelepon(e.target.value)} 
              required 
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all outline-none" 
              placeholder="08123456789"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all outline-none" 
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading} 
            className="w-full mt-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold py-3.5 px-4 rounded-xl hover:from-indigo-700 hover:to-blue-700 focus:ring-4 focus:ring-indigo-300 transition-all flex justify-center items-center shadow-lg disabled:opacity-70"
          >
            {isLoading ? (
              // Animasi berputar (Spinner) saat loading
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              'Daftar Sekarang'
            )}
          </button>
        </form>

        {/* Link menuju halaman Login */}
        <p className="text-center mt-6 text-sm text-gray-500">
          Sudah punya akun?{' '}
          <button onClick={() => onNavigate('login')} className="text-indigo-600 font-bold hover:underline">
            Login di sini
          </button>
        </p>
      </div>
    </div>
  );
}