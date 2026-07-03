package com.crud.toko.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.annotation.Generated;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Table;
import lombok.*;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;

import jakarta.persistence.GenerationType;

@Entity
@Table(name="produk")
@NoArgsConstructor
@AllArgsConstructor
@Data
public class Produk {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name="namaProduk")
    private String namaProduk;

    @Column(name="harga")
    private double harga;

    @Column(name="stok")
    private int stok;

    @JsonIgnore // Wajib ditambahkan!
    @OneToMany(mappedBy = "produk", cascade = CascadeType.ALL)
    private List<Pesanan> daftarPesanan;
}
