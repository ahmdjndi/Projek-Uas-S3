package com.kurikulum.crud;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class CrudApplication {
    public static void main(String[] args) {
        SpringApplication.run(CrudApplication.class, args);
        System.out.println("✅ Spring Boot Kurikulum API berjalan di http://localhost:8080");
        System.out.println("📚 API Endpoints:");
        System.out.println("  GET    http://localhost:8081/api/kurikulum");
        System.out.println("  GET    http://localhost:8081/api/kurikulum/prodi/{prodi}");
    }
}