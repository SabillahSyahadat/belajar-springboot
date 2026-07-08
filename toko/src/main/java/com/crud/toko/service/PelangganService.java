package com.crud.toko.service;
import com.crud.toko.model.Pesanan;
import java.util.List;
public interface PelangganService {
    
    List<Pesanan> getPesananProduk(Long id);
    
}
