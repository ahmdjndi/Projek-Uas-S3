package com.kurikulum.crud.service;

import com.kurikulum.crud.entity.Prodi;
import com.kurikulum.crud.repository.ProdiRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProdiService {
    private final ProdiRepository repo;

    public ProdiService(ProdiRepository repo) {
        this.repo = repo;
    }

    public List<Prodi> getAll() { return repo.findAll(); }
    public Optional<Prodi> getById(Integer id) { return repo.findById(id); }
    public Prodi save(Prodi p) { return repo.save(p); }
    public void delete(Integer id) { repo.deleteById(id); }
    public boolean exists(Integer id) { return repo.existsById(id); }
}
