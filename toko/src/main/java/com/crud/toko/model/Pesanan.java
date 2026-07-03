package com.crud.toko.model;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.persistence.Table;

import com.crud.toko.model.Produk;

@Entity
@Table(name="pesanan")
@NoArgsConstructor
@AllArgsConstructor
@Data
public class Pesanan {
   
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "pelanggan_id", nullable = false) 
    // nullable = false berarti pesanan tidak boleh dibuat tanpa pelanggan
    private Pelanggan pelanggan;

    // --- RELASI KE PRODUK ---
    @ManyToOne
    @JoinColumn(name = "produk_id", nullable = false)
    // nullable = false berarti pesanan tidak boleh dibuat tanpa produk
    private Produk produk;

    // --- FIELD TAMBAHAN ---
    private int jumlah;
    
    private double totalHarga; // (opsional) hasil dari jumlah * produk.getHarga()

    // Otomatis mencatat waktu pesanan dibuat
    private LocalDateTime tanggalPesanan = LocalDateTime.now();

    private String status = "PENDING";
}
