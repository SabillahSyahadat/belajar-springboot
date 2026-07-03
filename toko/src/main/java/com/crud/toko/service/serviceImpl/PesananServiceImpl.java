package com.crud.toko.service.serviceImpl;

import com.crud.toko.service.PesananService;
import com.crud.toko.repository.PesananRepository;
import com.crud.toko.repository.ProdukRepository;
import com.crud.toko.repository.PelangganRepository;
import com.crud.toko.DTO.PembayaranDTO;
import com.crud.toko.DTO.PesananDTO;
import com.crud.toko.model.Produk;
import com.crud.toko.model.Pelanggan;
import com.crud.toko.model.Pesanan;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PesananServiceImpl implements PesananService{
    
    @Autowired
    private PesananRepository pesananRepository;

    @Autowired
    private ProdukRepository produkRepository;

    @Autowired
    private PelangganRepository pelangganRepository;

    @Override
    public Pesanan checkout(PesananDTO pesanan){
        
        Pesanan pesananNew = new Pesanan();
        Produk produk = produkRepository.findById(pesanan.getIdProduk())
            .orElseThrow(() -> new RuntimeException("Gagal: Produk dengan ID " + pesanan.getIdProduk() + " tidak ditemukan di database."));

        Pelanggan pelanggan = pelangganRepository.findById(pesanan.getIdPelanggan())
            .orElseThrow(() -> new RuntimeException("Gagal: Pelanggan dengan ID " + pesanan.getIdPelanggan() + " tidak ditemukan di database."));

        if (produk.getStok() < pesanan.getJumlah()) {
            throw new RuntimeException("Gagal: Stok produk '" + produk.getNamaProduk() + "' tidak mencukupi (Tersedia: " + produk.getStok() + ").");
        }

        produk.setStok(produk.getStok() - pesanan.getJumlah());
        produkRepository.save(produk);

        pesananNew.setProduk(produk);
        pesananNew.setPelanggan(pelanggan);
        pesananNew.setJumlah(pesanan.getJumlah());
        
        double totalHarga = produk.getHarga() * pesanan.getJumlah();
        pesananNew.setTotalHarga(totalHarga);

        return pesananRepository.save(pesananNew);
    }

    @Override
    public String payment(PembayaranDTO pembayaran){
        
        Pesanan pesanan = pesananRepository.findById(pembayaran.getIdPesanan()).orElse(null);

        if(pembayaran.getCash() < pesanan.getTotalHarga()){
            return "Uang tunai kurang";
        }


        double kembalian = pembayaran.getCash() - pesanan.getTotalHarga();

        pesanan.setStatus("LUNAS");
        pesananRepository.save(pesanan);

        if(kembalian == 0){
            return "Transaksi berhasil!";
        }else{
            return "Transaksi berhasil! Kembalian: Rp " + kembalian;
        }
    }

    @Override
    public List<Pesanan> getAllPesanan(){
        return pesananRepository.findAll();
    }
}
 