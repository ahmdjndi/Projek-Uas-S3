package com.kurikulum.crud.controller;

import com.kurikulum.crud.entity.Kurikulum;
import com.kurikulum.crud.service.KurikulumService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/kurikulum")
@CrossOrigin(origins = "http://localhost:4200")
public class KurikulumController {

    private final KurikulumService service;

    public KurikulumController(KurikulumService service) {
        this.service = service;
    }

    @GetMapping
    public List<Kurikulum> getAll() { return service.getAll(); }

    @GetMapping("/prodi/{idProdi}")
    public List<Kurikulum> getByProdi(@PathVariable Integer idProdi) {
        return service.getByProdiId(idProdi);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Kurikulum> getById(@PathVariable String id) {
        return service.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Kurikulum create(@RequestBody Kurikulum k) {
        // Abaikan ID yang dikirim client, backend akan membuat otomatis
        k.setIdKurikulum(null);
        return service.create(k);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Kurikulum> update(@PathVariable String id, @RequestBody Kurikulum k) {
        try {
            return ResponseEntity.ok(service.update(id, k));
        } catch (ResponseStatusException ex) {
            if (ex.getStatusCode() == HttpStatus.NOT_FOUND) {
                return ResponseEntity.notFound().build();
            }
            throw ex;
        }
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Kurikulum> updateStatus(@PathVariable String id, @RequestBody Map<String, String> body) {
        String status = body.get("status");
        return ResponseEntity.ok(service.updateStatus(id, status));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        if (!service.exists(id)) return ResponseEntity.notFound().build();
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
