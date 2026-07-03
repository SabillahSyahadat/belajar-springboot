package com.crud.toko.service.serviceImpl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.crud.toko.repository.ProdukRepository;
import com.crud.toko.service.PelangganService;
import com.crud.toko.model.Pesanan;
import com.crud.toko.repository.PesananRepository;
import java.util.List;
import com.crud.toko.model.Pelanggan;
import com.crud.toko.repository.PelangganRepository;
import jakarta.transaction.Transactional;

@Service
public class PelangganServiceImpl implements PelangganService{
    
    @Autowired
    private PesananRepository pesananRepository;

    @Autowired
    private ProdukRepository produkRepository;

    @Autowired
    private PelangganRepository pelangganRepository;

    @Override
    @Transactional
    public List<Pesanan> getPesananProduk(Long id){
   
    Pelanggan pelanggan = pelangganRepository.findById(id)
        .orElseThrow(() -> new RuntimeException("Pelanggan dengan ID " + id + " tidak ditemukan."));
    return pelanggan.getDaftarPesanan();
}
}
 