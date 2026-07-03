package com.crud.toko.service.serviceImpl;

import org.springframework.stereotype.Service;
import com.crud.toko.model.Admin;
import com.crud.toko.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import com.crud.toko.service.AdminService;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.crud.toko.DTO.AuthDTO;


@Service
public class AdminServiceImpl implements AdminService{

    @Autowired
    private AdminRepository adminRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public Admin create(Admin admin){
        admin.setPassword(passwordEncoder.encode(admin.getPassword()));
        return adminRepository.save(admin);
    }

    @Override
    public String login(AuthDTO authDTO){
        Admin authAdmin = adminRepository.findByEmail(authDTO.getEmail());

        if(authAdmin == null){
            return("Admin tidak ditemukan!");
        }

        if(passwordEncoder.matches(authDTO.getPassword(), authAdmin.getPassword())){
            return "Login Berhasil !";
        }else{
            return "Password Salah !";
        }
    }

    
}
