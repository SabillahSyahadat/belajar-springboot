import { useState } from 'react';

interface Produk {
  id: number;
  namaProduk: string;
  harga: number;
  stok: number;
}

interface CheckoutModalProps {
  produk: Produk | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function CheckoutModal({ produk, onClose, onSuccess }: CheckoutModalProps) {
  const savedId = localStorage.getItem('idPelanggan') || '';
  const [idPelanggan, setIdPelanggan] = useState(savedId);
  const [jumlah, setJumlah] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  if (!produk) return null;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (jumlah > produk.stok) {
      setError('Jumlah melebihi stok yang tersedia.');
      setIsLoading(false);
      return;
    }

    const pesananDTO = {
      idPelanggan: Number(idPelanggan),
      idProduk: produk.id,
      jumlah: jumlah
    };

    try {
      const response = await fetch('http://localhost:8000/api/pesanan/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pesananDTO)
      });

      if (response.ok) {
        onSuccess();
      } else {
        const errText = await response.text();
        setError('⚠️ ' + errText);
      }
    } catch (err) {
      setError('🔌 Gagal terhubung ke server.');
    } finally {
      setIsLoading(false);
    }
  };

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        
        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Checkout Produk</h2>
          
          <div className="bg-indigo-50 p-4 rounded-xl mb-6">
            <h3 className="font-semibold text-indigo-900">{produk.namaProduk}</h3>
            <p className="text-indigo-700 font-bold mt-1">{formatRupiah(produk.harga)} <span className="text-sm font-normal text-indigo-500">/ item</span></p>
            <p className="text-xs text-indigo-500 mt-2">Sisa stok: {produk.stok}</p>
          </div>

          {error && <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-200">{error}</div>}

          <form onSubmit={handleCheckout} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">ID Pelanggan Anda</label>
              <input 
                type="number" 
                required 
                min="1"
                value={idPelanggan}
                onChange={(e) => setIdPelanggan(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                placeholder="Masukkan ID Anda"
              />
              <p className="text-xs text-gray-500 mt-1">*Jika Anda sudah login, ID akan terisi otomatis.</p>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Jumlah Beli</label>
              <div className="flex items-center gap-3">
                 <button type="button" onClick={() => setJumlah(Math.max(1, jumlah - 1))} className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-gray-600 transition-colors">-</button>
                 <span className="text-lg font-bold w-12 text-center">{jumlah}</span>
                 <button type="button" onClick={() => setJumlah(Math.min(produk.stok, jumlah + 1))} className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-gray-600 transition-colors">+</button>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 mt-6 flex items-center justify-between">
              <span className="text-gray-500 font-medium">Total:</span>
              <span className="text-2xl font-black text-indigo-600">{formatRupiah(produk.harga * jumlah)}</span>
            </div>

            <button type="submit" disabled={isLoading} className="w-full mt-4 bg-indigo-600 text-white font-bold py-3.5 px-4 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 disabled:opacity-70 flex items-center justify-center">
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              ) : 'Pesan Sekarang'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
