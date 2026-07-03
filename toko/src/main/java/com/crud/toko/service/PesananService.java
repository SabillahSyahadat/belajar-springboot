package com.crud.toko.service;

import com.crud.toko.DTO.PembayaranDTO;
import com.crud.toko.DTO.PesananDTO;
import com.crud.toko.model.Pesanan;
import java.util.List;

public interface PesananService {
    
    Pesanan checkout(PesananDTO pesanan);
    String payment(PembayaranDTO pembayaran);
    List<Pesanan> getAllPesanan();
}
