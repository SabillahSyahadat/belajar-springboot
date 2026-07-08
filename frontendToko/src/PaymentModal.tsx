import { useState } from 'react';

interface PaymentModalProps {
  idPesanan: number;
  totalHarga: number;
  onClose: () => void;
  onSuccess: (pesanKembalian: string) => void;
}

export default function PaymentModal({ idPesanan, totalHarga, onClose, onSuccess }: PaymentModalProps) {
  const [cash, setCash] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const uangCash = Number(cash);
    if (uangCash < totalHarga) {
      setError('Uang yang dibayarkan kurang dari total tagihan.');
      setIsLoading(false);
      return;
    }

    const pembayaranDTO = {
      idPesanan: idPesanan,
      cash: uangCash
    };

    try {
      const response = await fetch('http://localhost:8000/api/pesanan/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pembayaranDTO)
      });

      if (response.ok) {
        const text = await response.text();
        if(text.includes('kurang')){
            setError(text);
        } else {
            onSuccess(text);
        }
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        
        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Pembayaran</h2>
          <p className="text-gray-500 text-sm mb-6">Order #{idPesanan}</p>
          
          <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-xl mb-6 flex flex-col items-center justify-center">
            <span className="text-emerald-700 font-semibold mb-1">Total Tagihan</span>
            <span className="text-3xl font-black text-emerald-600">{formatRupiah(totalHarga)}</span>
          </div>

          {error && <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-200">{error}</div>}

          <form onSubmit={handlePayment} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Uang Tunai (Cash)</label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-gray-500 font-bold">Rp</span>
                <input 
                  type="number" 
                  required 
                  min={totalHarga}
                  value={cash}
                  onChange={(e) => setCash(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all font-bold text-gray-800 text-lg"
                  placeholder="0"
                />
              </div>
              
              {cash && Number(cash) >= totalHarga && (
                  <div className="mt-3 text-sm flex justify-between px-1">
                      <span className="text-gray-500">Kembalian:</span>
                      <span className="font-bold text-gray-800">{formatRupiah(Number(cash) - totalHarga)}</span>
                  </div>
              )}
            </div>

            <button type="submit" disabled={isLoading} className="w-full mt-6 bg-emerald-500 text-white font-bold py-3.5 px-4 rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-200 disabled:opacity-70 flex items-center justify-center">
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              ) : 'Konfirmasi Pembayaran'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
