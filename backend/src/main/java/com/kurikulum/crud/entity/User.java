package com.kurikulum.crud.entity;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @Column(nullable = false, length = 255)
    private String password; // hash BCrypt

    @Column(unique = true, length = 100)
    private String email;

    @Column(nullable = false, length = 20)
    private String role; // ADMIN / STUDENT

    @Column(length = 100)
    private String nama;
}
