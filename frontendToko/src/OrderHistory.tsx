import { useState, useEffect } from 'react';
import PaymentModal from './PaymentModal';

interface OrderHistoryProps {
  onNavigate: (view: 'katalog' | 'login' | 'register' | 'history' | 'admin-login') => void;
}

export default function OrderHistory({ onNavigate }: OrderHistoryProps) {
  const savedId = localStorage.getItem('idPelanggan') || '';
  const [idPelanggan, setIdPelanggan] = useState(savedId);
  const [pesananList, setPesananList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState('');
  
  // State untuk Payment Modal
  const [paymentPesanan, setPaymentPesanan] = useState<any | null>(null);

  const fetchPesanan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idPelanggan) return;

    setIsLoading(true);
    setError('');
    setHasSearched(true);

    try {
      const response = await fetch(`http://localhost:8000/api/pelanggan/pesanan/${idPelanggan}`);
      if (response.ok) {
        const data = await response.json();
        setPesananList(data);
      } else {
        const errText = await response.text();
        setError(errText || 'Terjadi kesalahan saat mencari pesanan.');
        setPesananList([]);
      }
    } catch (err) {
      setError('Gagal terhubung ke server.');
      setPesananList([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Auto fetch jika idPelanggan sudah ada dari login
  useEffect(() => {
    if (savedId) {
      const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
      fetchPesanan(fakeEvent);
    }
  }, []);

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  const handlePaymentSuccess = (msg: string) => {
    setPaymentPesanan(null);
    alert(msg);
    // Refresh history
    const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
    fetchPesanan(fakeEvent);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-12">
      {/* Navbar Minimalis */}
      <nav className="bg-white shadow-sm px-6 py-4 mb-8 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto flex items-center">
          <button onClick={() => onNavigate('katalog')} className="text-gray-500 hover:text-indigo-600 transition flex items-center mr-6">
            <svg className="w-6 h-6 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Kembali
          </button>
          <h1 className="text-xl font-bold text-gray-800">Riwayat Pesanan</h1>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6">
        {/* Form Cari ID */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Masukkan ID Pelanggan Anda</h2>
          <form onSubmit={fetchPesanan} className="flex flex-col sm:flex-row gap-4">
            <input 
              type="number" 
              required
              value={idPelanggan}
              onChange={(e) => setIdPelanggan(e.target.value)}
              placeholder="Contoh: 1"
              className="flex-1 px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
            />
            <button type="submit" disabled={isLoading} className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-md active:scale-95 whitespace-nowrap flex items-center justify-center">
              {isLoading ? 'Mencari...' : 'Cari Pesanan'}
            </button>
          </form>
          <p className="text-xs text-gray-500 mt-3">*Jika Anda sudah login, data pesanan akan otomatis muncul.</p>
        </div>

        {/* Hasil Pencarian */}
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 font-medium mb-6">
            {error}
          </div>
        )}

        {hasSearched && !error && pesananList.length === 0 && !isLoading && (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
            <h3 className="text-xl font-bold text-gray-700">Tidak ada pesanan.</h3>
            <p className="text-gray-500 mt-2">Belum ada transaksi dengan ID tersebut.</p>
          </div>
        )}

        {pesananList.length > 0 && (
          <div className="space-y-4">
            {pesananList.map((pesanan) => (
              <div key={pesanan.idPesanan} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:shadow-md transition-all">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-bold text-gray-400">Order #{pesanan.idPesanan}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${pesanan.status === 'LUNAS' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'}`}>
                      {pesanan.status || 'BELUM BAYAR'}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{pesanan.produk?.namaProduk}</h3>
                  <p className="text-gray-500 text-sm mt-1">Jumlah: {pesanan.jumlah} item &nbsp;•&nbsp; @ {formatRupiah(pesanan.produk?.harga || 0)}</p>
                </div>
                
                <div className="flex flex-col sm:items-end w-full sm:w-auto">
                  <span className="text-sm text-gray-500 mb-1">Total Harga</span>
                  <span className="text-xl font-black text-indigo-600 mb-3">{formatRupiah(pesanan.totalHarga)}</span>
                  
                  {(!pesanan.status || pesanan.status !== 'LUNAS') && (
                     <button 
                       onClick={() => setPaymentPesanan(pesanan)}
                       className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold shadow-sm transition-colors text-sm w-full sm:w-auto"
                     >
                       Bayar Sekarang
                     </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {paymentPesanan && (
        <PaymentModal 
          // UBAH .idPesanan menjadi .id
          idPesanan={paymentPesanan.id} 
          totalHarga={paymentPesanan.totalHarga}
          onClose={() => setPaymentPesanan(null)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}
