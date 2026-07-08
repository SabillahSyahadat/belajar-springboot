package com.crud.toko.service;
import com.crud.toko.DTO.AuthDTO;
import com.crud.toko.model.Pelanggan;
public interface AuthService {

    Pelanggan registerPelanggan(Pelanggan pelanggan);
    Object loginPelanggan(AuthDTO authDTO);
}
