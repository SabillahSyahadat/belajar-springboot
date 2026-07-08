import { useState, useEffect } from 'react';
import Login from './Login';
import Register from './Register';
import OrderHistory from './OrderHistory';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';
import CheckoutModal from './CheckoutModal';

// Tipe data produk
interface Produk {
  id: number;
  namaProduk: string;
  harga: number;
  stok: number;
}

type ViewState = 'katalog' | 'login' | 'register' | 'history' | 'admin-login' | 'admin-dashboard';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('katalog');
  const [produkList, setProdukList] = useState<Produk[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  
  // State untuk modal checkout
  const [selectedProduk, setSelectedProduk] = useState<Produk | null>(null);

  const fetchProduk = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/produk/getAll');
      if (!response.ok) throw new Error('Gagal mengambil data');
      const data = await response.json();
      setProdukList(data);
    } catch (err) {
      setError('Gagal terhubung ke server.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (currentView === 'katalog') {
       fetchProduk();
    }
  }, [currentView]);

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  // ----- LOGIKA ROUTING -----
  if (currentView === 'login') return <Login onNavigate={setCurrentView} />;
  if (currentView === 'register') return <Register onNavigate={setCurrentView} />;
  if (currentView === 'history') return <OrderHistory onNavigate={setCurrentView} />;
  if (currentView === 'admin-login') return <AdminLogin onNavigate={setCurrentView} />;
  if (currentView === 'admin-dashboard') return <AdminDashboard onNavigate={setCurrentView} />;

  // Jika currentView === 'katalog', tampilkan kode di bawah ini:
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* Navbar Diperbarui dengan Tombol Admin & Riwayat */}
      <nav className="bg-white shadow-sm px-6 py-4 mb-8 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <h1 className="text-2xl font-black text-indigo-600 tracking-tight cursor-pointer">TokoKuy.</h1>
          
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
            <button 
              onClick={() => setCurrentView('history')}
              className="text-indigo-600 hover:text-indigo-800 font-bold px-3 py-2 transition-colors flex items-center bg-indigo-50 rounded-xl"
            >
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Pesanan Saya
            </button>

            <div className="w-px h-6 bg-gray-200 hidden md:block"></div>

            <button 
              onClick={() => setCurrentView('admin-login')}
              className="text-gray-500 hover:text-gray-800 font-semibold transition-colors px-2"
            >
              Admin Panel
            </button>

            <button 
              onClick={() => setCurrentView('login')}
              className="text-gray-600 hover:text-indigo-600 font-semibold transition-colors ml-2"
            >
              Masuk
            </button>
            <button 
              onClick={() => setCurrentView('register')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl font-semibold transition-all shadow-md active:scale-95"
            >
              Daftar
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pb-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Semua Produk</h2>
          <p className="text-gray-500 mt-1">Temukan barang kebutuhan Anda di sini</p>
        </div>

        {isLoading && (
          <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div></div>
        )}

        {!isLoading && !error && produkList.length === 0 && (
            <div className="text-center py-20 text-gray-500">
                Belum ada produk yang ditambahkan.
            </div>
        )}

        {!isLoading && !error && produkList.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {produkList.map((produk) => (
              <div key={produk.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
                <div className="h-48 bg-gradient-to-br from-indigo-100 to-blue-50 w-full relative">
                    <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-70 transition-opacity">
                      <svg className="w-16 h-16 text-indigo-300" fill="currentColor" viewBox="0 0 24 24"><path d="M20 7h-4V4c0-1.103-.897-2-2-2h-4c-1.103 0-2 .897-2 2v3H4c-1.103 0-2 .897-2 2v11c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V9c0-1.103-.897-2-2-2zM10 4h4v3h-4V4zM4 9h16v11H4V9z" /></svg>
                    </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">{produk.namaProduk}</h3>
                    <p className="text-xl font-extrabold text-indigo-600 mb-4">{formatRupiah(produk.harga)}</p>
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${produk.stok > 10 ? 'bg-emerald-100 text-emerald-700' : produk.stok > 0 ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}`}>
                      {produk.stok > 0 ? `Sisa Stok: ${produk.stok}` : 'Stok Habis'}
                    </span>
                    <button 
                      onClick={() => setSelectedProduk(produk)}
                      disabled={produk.stok === 0} 
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed shadow-md"
                    >
                      Beli
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Tampilkan Checkout Modal jika ada produk yang dipilih */}
      {selectedProduk && (
        <CheckoutModal 
          produk={selectedProduk} 
          onClose={() => setSelectedProduk(null)}
          onSuccess={() => {
            setSelectedProduk(null);
            alert("Pesanan berhasil dibuat! Silakan cek menu 'Pesanan Saya' untuk membayar.");
            fetchProduk(); // Update stok di tampilan
          }}
        />
      )}
    </div>
  );
}