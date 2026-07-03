package com.crud.toko.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.crud.toko.model.Pesanan;

@Repository
public interface PesananRepository extends JpaRepository<Pesanan, Long> {
    
}
