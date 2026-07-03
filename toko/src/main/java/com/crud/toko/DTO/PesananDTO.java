package com.crud.toko.DTO;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PesananDTO {
    
    private Long idPelanggan;
    private Long idProduk;
    private int jumlah;
}
