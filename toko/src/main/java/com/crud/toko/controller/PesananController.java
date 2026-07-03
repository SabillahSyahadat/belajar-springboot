package com.crud.toko.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.crud.toko.service.PesananService;
import com.crud.toko.model.Pesanan;

import com.crud.toko.DTO.PembayaranDTO;
import com.crud.toko.DTO.PesananDTO;
import java.util.List;
import com.crud.toko.repository.ProdukRepository;
import com.crud.toko.model.Produk;

@RestController
@RequestMapping("/api/pesanan")
@CrossOrigin(origins = "*")
public class PesananController {

    @Autowired
    private PesananService pesananService;

    @Autowired
    private ProdukRepository produkRepository;

    
    @PostMapping("/checkout")
    public ResponseEntity<?> checkout(@RequestBody PesananDTO pesanan){

        Produk produk = produkRepository.findById(pesanan.getIdProduk()).get();

        if(produk.getStok()< pesanan.getJumlah()){
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Stok produk tidak mencukupi");
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(pesananService.checkout(pesanan));
    }

    @PostMapping("/payment")
    public ResponseEntity<String>payment(@RequestBody PembayaranDTO pembayaran){
        return ResponseEntity.status(HttpStatus.OK).body(pesananService.payment(pembayaran));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Pesanan>> getAll(){
        return ResponseEntity.status(HttpStatus.OK).body(pesananService.getAllPesanan());
    }
    
}
