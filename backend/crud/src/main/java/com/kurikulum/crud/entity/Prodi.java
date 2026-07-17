package com.kurikulum.crud.entity;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "prodi")
public class Prodi {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer idProdi;

    @Column(nullable = false, length = 200)
    private String namaProdi;
}
