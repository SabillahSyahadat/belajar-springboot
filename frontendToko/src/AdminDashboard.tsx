import { useState, useEffect } from 'react';

interface AdminDashboardProps {
  onNavigate: (view: 'katalog') => void;
}

export default function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'pesanan' | 'produk' | 'admin'>('pesanan');
  const [pesananList, setPesananList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<{msg: string, isError: boolean} | null>(null);

  // Form State Tambah Produk
  const [prodNama, setProdNama] = useState('');
  const [prodHarga, setProdHarga] = useState('');
  const [prodStok, setProdStok] = useState('');

  // Form State Tambah Admin
  const [admNama, setAdmNama] = useState('');
  const [admEmail, setAdmEmail] = useState('');
  const [admTelepon, setAdmTelepon] = useState('');
  const [admPassword, setAdmPassword] = useState('');

  const fetchAllPesanan = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/pesanan/all');
      if (response.ok) {
        const data = await response.json();
        setPesananList(data);
      }
    } catch (err) {
      setNotification({msg: 'Gagal mengambil data pesanan', isError: true});
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'pesanan') {
      fetchAllPesanan();
    }
  }, [activeTab]);

  const handleAddProduk = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/produk/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          namaProduk: prodNama,
          harga: Number(prodHarga),
          stok: Number(prodStok)
        }),
      });
      if (response.ok) {
        setNotification({msg: 'Produk berhasil ditambahkan!', isError: false});
        setProdNama(''); setProdHarga(''); setProdStok('');
      } else {
        setNotification({msg: 'Gagal menambah produk.', isError: true});
      }
    } catch (err) {
      setNotification({msg: 'Server error.', isError: true});
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/admin/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nama: admNama,
          email: admEmail,
          nomorTelepon: admTelepon,
          password: admPassword
        }),
      });
      if (response.ok) {
        setNotification({msg: 'Admin berhasil ditambahkan!', isError: false});
        setAdmNama(''); setAdmEmail(''); setAdmTelepon(''); setAdmPassword('');
      } else {
        setNotification({msg: 'Gagal menambah admin.', isError: true});
      }
    } catch (err) {
      setNotification({msg: 'Server error.', isError: true});
    } finally {
      setIsLoading(false);
    }
  };

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-2xl font-black text-white tracking-tight">Admin<span className="text-indigo-500">Panel</span></h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button onClick={() => setActiveTab('pesanan')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'pesanan' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}>Semua Pesanan</button>
          <button onClick={() => setActiveTab('produk')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'produk' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}>Tambah Produk</button>
          <button onClick={() => setActiveTab('admin')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'admin' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}>Tambah Admin</button>
        </nav>
        <div className="p-4 border-t border-gray-700">
          <button onClick={() => onNavigate('katalog')} className="w-full px-4 py-3 rounded-xl font-medium text-red-400 hover:bg-red-900/30 transition-colors flex items-center justify-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          {notification && (
            <div className={`mb-6 p-4 rounded-xl flex justify-between items-center ${notification.isError ? 'bg-red-900/30 text-red-400 border border-red-800' : 'bg-emerald-900/30 text-emerald-400 border border-emerald-800'}`}>
              <span>{notification.msg}</span>
              <button onClick={() => setNotification(null)} className="text-xl">&times;</button>
            </div>
          )}

          {/* TAB PESANAN */}
          {activeTab === 'pesanan' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Semua Pesanan</h2>
                <button onClick={fetchAllPesanan} className="bg-gray-800 border border-gray-700 hover:bg-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">Refresh Data</button>
              </div>
              
              <div className="bg-gray-800 rounded-2xl shadow-xl border border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-900 border-b border-gray-700 text-gray-400 text-sm">
                        <th className="p-4 font-semibold">ID</th>
                        <th className="p-4 font-semibold">Pelanggan</th>
                        <th className="p-4 font-semibold">Produk</th>
                        <th className="p-4 font-semibold">Jumlah</th>
                        <th className="p-4 font-semibold">Total Harga</th>
                        <th className="p-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700/50">
                      {pesananList.length === 0 ? (
                        <tr><td colSpan={6} className="p-8 text-center text-gray-500">Tidak ada pesanan masuk.</td></tr>
                      ) : (
                        pesananList.map((p) => (
                          <tr key={p.idPesanan} className="hover:bg-gray-700/30 transition-colors">
                            <td className="p-4">#{p.idPesanan}</td>
                            <td className="p-4">
                              <div className="font-bold text-white">{p.pelanggan?.nama}</div>
                              <div className="text-xs text-gray-500">ID: {p.pelanggan?.id}</div>
                            </td>
                            <td className="p-4">{p.produk?.namaProduk}</td>
                            <td className="p-4">{p.jumlah}</td>
                            <td className="p-4 font-bold text-indigo-400">{formatRupiah(p.totalHarga)}</td>
                            <td className="p-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${p.status === 'LUNAS' ? 'bg-emerald-900/40 text-emerald-400 border border-emerald-800/50' : 'bg-orange-900/40 text-orange-400 border border-orange-800/50'}`}>
                                {p.status || 'BELUM BAYAR'}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB TAMBAH PRODUK */}
          {activeTab === 'produk' && (
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold text-white mb-6">Tambah Produk Baru</h2>
              <form onSubmit={handleAddProduk} className="bg-gray-800 p-8 rounded-3xl border border-gray-700 space-y-5 shadow-xl">
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Nama Produk</label>
                  <input required value={prodNama} onChange={e=>setProdNama(e.target.value)} type="text" className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all text-white" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Harga (Rp)</label>
                  <input required value={prodHarga} onChange={e=>setProdHarga(e.target.value)} type="number" min="0" className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all text-white" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Stok Awal</label>
                  <input required value={prodStok} onChange={e=>setProdStok(e.target.value)} type="number" min="0" className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all text-white" />
                </div>
                <button type="submit" disabled={isLoading} className="w-full mt-2 bg-indigo-600 text-white font-bold py-3.5 rounded-xl hover:bg-indigo-700 transition-all">
                  {isLoading ? 'Menyimpan...' : 'Simpan Produk'}
                </button>
              </form>
            </div>
          )}

          {/* TAB TAMBAH ADMIN */}
          {activeTab === 'admin' && (
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold text-white mb-6">Daftarkan Admin Baru</h2>
              <form onSubmit={handleAddAdmin} className="bg-gray-800 p-8 rounded-3xl border border-gray-700 space-y-5 shadow-xl">
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Nama Lengkap</label>
                  <input required value={admNama} onChange={e=>setAdmNama(e.target.value)} type="text" className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 focus:border-indigo-500 outline-none text-white" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Email</label>
                  <input required value={admEmail} onChange={e=>setAdmEmail(e.target.value)} type="email" className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 focus:border-indigo-500 outline-none text-white" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Nomor Telepon</label>
                  <input required value={admTelepon} onChange={e=>setAdmTelepon(e.target.value)} type="text" className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 focus:border-indigo-500 outline-none text-white" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-400 mb-1">Password</label>
                  <input required value={admPassword} onChange={e=>setAdmPassword(e.target.value)} type="password" className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 focus:border-indigo-500 outline-none text-white" />
                </div>
                <button type="submit" disabled={isLoading} className="w-full mt-2 bg-indigo-600 text-white font-bold py-3.5 rounded-xl hover:bg-indigo-700 transition-all">
                  {isLoading ? 'Menyimpan...' : 'Simpan Admin'}
                </button>
              </form>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
