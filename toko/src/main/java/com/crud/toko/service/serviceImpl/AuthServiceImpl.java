package com.crud.toko.service.serviceImpl;
import com.crud.toko.DTO.AuthDTO;
import com.crud.toko.model.Pelanggan;
import com.crud.toko.repository.PelangganRepository;
import com.crud.toko.service.AuthService;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;



@Service
public class AuthServiceImpl implements AuthService{


    @Autowired
    private PelangganRepository pelangganRepository;
    
    @Override
    public Pelanggan registerPelanggan(Pelanggan pelanggan) {
        return pelangganRepository.save(pelanggan);
    }

    @Override
    public Object loginPelanggan(AuthDTO authDTO) {

        Pelanggan pelanggan = pelangganRepository.findByEmail(authDTO.getEmail());

        if(pelanggan == null){
            return "Gagal Login, Email Tidak Terdaftar";
        }
        if(!pelanggan.getPassword().equals(authDTO.getPassword())){
            return "Gagal Login, Password Salah";
        }
        return pelanggan;
    }
}