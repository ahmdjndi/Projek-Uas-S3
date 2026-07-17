package com.kurikulum.crud.controller;

import com.kurikulum.crud.entity.Prodi;
import com.kurikulum.crud.service.ProdiService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/prodi")
@CrossOrigin(origins = "http://localhost:4200")
public class ProdiController {

    private final ProdiService service;

    public ProdiController(ProdiService service) {
        this.service = service;
    }

    @GetMapping
    public List<Prodi> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Prodi> getById(@PathVariable Integer id) {
        return service.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Prodi create(@RequestBody Prodi prodi) { return service.save(prodi); }

    @PutMapping("/{id}")
    public ResponseEntity<Prodi> update(@PathVariable Integer id, @RequestBody Prodi prodi) {
        if (!service.exists(id)) return ResponseEntity.notFound().build();
        prodi.setIdProdi(id);
        return ResponseEntity.ok(service.save(prodi));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        if (!service.exists(id)) return ResponseEntity.notFound().build();
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
