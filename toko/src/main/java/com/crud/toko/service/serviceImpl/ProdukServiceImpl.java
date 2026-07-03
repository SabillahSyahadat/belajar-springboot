package com.crud.toko.service.serviceImpl;
import com.crud.toko.model.Produk;
import com.crud.toko.repository.ProdukRepository;
import com.crud.toko.service.ProdukService;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;

@Service
public class ProdukServiceImpl implements ProdukService {
    
    @Autowired
    private ProdukRepository produkRepository;
    
    @Override
    public Produk create(Produk produk){
        return produkRepository.save(produk);
    }

    public List<Produk> getAllProduk(){
        return produkRepository.findAll();
    }
}
