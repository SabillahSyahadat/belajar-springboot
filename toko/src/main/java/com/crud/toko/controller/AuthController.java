package com.crud.toko.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import com.crud.toko.DTO.AuthDTO;
import com.crud.toko.model.Pelanggan;
import com.crud.toko.repository.PelangganRepository;
import com.crud.toko.service.AuthService;

@RestController
@RequestMapping("api")
@CrossOrigin(origins = "*")
public class AuthController {
    
    @Autowired
    private AuthService authService;

    @Autowired
    private PelangganRepository pelangganRepository;

    @PostMapping("/pelanggan/register")
    public ResponseEntity<?> registerPelanggan(@RequestBody Pelanggan pelanggan){

        Pelanggan pelangganNew = pelangganRepository.findByEmail(pelanggan.getEmail());

        if(pelangganNew !=null){
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Gagal Membuat Akun, Email Anda Telah Terdaftar");
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.registerPelanggan(pelanggan));
    }

    @PostMapping("/pelanggan/login")
    public ResponseEntity<?> loginPelanggan(@RequestBody AuthDTO authDTO){

        Pelanggan pelanggan = pelangganRepository.findByEmail(authDTO.getEmail());

        if(pelanggan ==null){
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Gagal Login, Email Tidak Terdaftar");
        }
        if(!pelanggan.getPassword().equals(authDTO.getPassword())){
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Gagal Login, Password Salah");
        }
        return ResponseEntity.status(HttpStatus.OK).body(authService.loginPelanggan(authDTO));
    }

    

}
