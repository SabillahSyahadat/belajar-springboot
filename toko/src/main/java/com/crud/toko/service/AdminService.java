package com.crud.toko.service;
import com.crud.toko.DTO.AuthDTO;
import com.crud.toko.model.Admin;

public interface AdminService {
    Admin create(Admin admin);
    String login(AuthDTO authDTO);
    
}
