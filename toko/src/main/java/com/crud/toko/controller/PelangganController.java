package com.crud.toko.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.crud.toko.model.Pesanan;
import com.crud.toko.service.PelangganService;
import java.util.List;

@RestController
@RequestMapping("/api/pelanggan")
@CrossOrigin(origins = "*")
public class PelangganController {
    
    @Autowired
    private PelangganService pelangganService;

    @GetMapping("/pesanan/{id}")
    public ResponseEntity <?> getPesanan(@PathVariable Long id){
        List<Pesanan> result = pelangganService.getPesananProduk(id);

        if(result.isEmpty()){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Pelanggan tidak memiliki pesanan");
        }
        
        return ResponseEntity.status(HttpStatus.OK).body(result); 
    }
}
