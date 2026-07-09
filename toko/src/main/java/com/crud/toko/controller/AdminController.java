package com.crud.toko.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.beans.factory.annotation.Autowired;
import com.crud.toko.model.Admin;
import com.crud.toko.DTO.AuthDTO;
import com.crud.toko.service.AdminService;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @PostMapping("/create")
    public ResponseEntity<Admin> createAdmin(@RequestBody Admin admin){
        Admin adminNew = adminService.create(admin);
        return ResponseEntity.status(HttpStatus.CREATED).body(adminNew);
    }
    
    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody AuthDTO authDTO){
        return ResponseEntity.status(HttpStatus.OK).body(adminService.login(authDTO)); //nanti diubah ke object Admin
    }
}
