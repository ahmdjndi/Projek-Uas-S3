package com.kurikulum.crud.entity;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "kurikulum")
public class Kurikulum {

    @Id
    @Column(name = "id_kurikulum", length = 50)
    private String idKurikulum;

    @Column(name = "nama_kurikulum", nullable = false, length = 200)
    private String namaKurikulum;

    @Column(name = "file", length = 255)
    private String file;

    @Column(name = "id_prodi", nullable = false)
    private Integer idProdi;

    @Column(name = "created_by", nullable = false)
    private Long createdBy;

    @Column(name = "status", length = 20)
    private String status;
}
