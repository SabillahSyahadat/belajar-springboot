package com.crud.toko.controller;

import org.springframework.web.bind.annotation.RestController;

import com.crud.toko.service.ProdukService;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.http.HttpStatus;
import com.crud.toko.model.Produk;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;


@RestController
@RequestMapping("/api/produk")
@CrossOrigin(origins = "*")
public class ProdukController {
    
    @Autowired
    private ProdukService produkService;

    @PostMapping("/create")
    public ResponseEntity<Produk>createProduk(@RequestBody Produk produk){
        return ResponseEntity.status(HttpStatus.CREATED).body(produkService.create(produk));
    }

    @GetMapping("/getAll")
    public ResponseEntity<List<Produk>> getAllProduk(){
        List<Produk> produkAll = produkService.getAllProduk();
        return ResponseEntity.status(HttpStatus.OK).body(produkAll);

    }
}
