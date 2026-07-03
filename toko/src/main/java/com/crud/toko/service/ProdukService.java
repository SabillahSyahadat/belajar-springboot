package com.crud.toko.service;
import com.crud.toko.model.Produk;
import java.util.List;

public interface ProdukService {
    Produk create(Produk produk);
    List<Produk> getAllProduk();
}
