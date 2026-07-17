package com.kurikulum.crud.service;

import com.kurikulum.crud.dao.KurikulumDao;
import com.kurikulum.crud.entity.Kurikulum;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

@Service
public class KurikulumService {

    private final KurikulumDao kurikulumDao;

    public KurikulumService(KurikulumDao kurikulumDao) {
        this.kurikulumDao = kurikulumDao;
    }

    public List<Kurikulum> getAll() { return kurikulumDao.findAll(); }

    public Optional<Kurikulum> getById(String id) { return kurikulumDao.findById(id); }

    public List<Kurikulum> getByProdiId(Integer idProdi) { return kurikulumDao.findByIdProdi(idProdi); }

    public Kurikulum create(Kurikulum kurikulum) {
        normalizeAndValidateStatus(kurikulum);
        String lastId = kurikulumDao.findLastIdKurikulum();
        int attempts = 0;
        while (attempts < 3) {
            String nextId = generateNextId(lastId);
            kurikulum.setIdKurikulum(nextId);
            try {
                return kurikulumDao.save(kurikulum);
            } catch (DataIntegrityViolationException ex) {
                // kemungkinan bentrok karena request paralel, coba lagi maksimal 2 kali
                lastId = nextId;
                attempts++;
            }
        }
        throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Gagal membuat ID kurikulum otomatis"
        );
    }

    public Kurikulum update(String id, Kurikulum kurikulum) {
        if (!kurikulumDao.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Kurikulum tidak ditemukan");
        }
        normalizeAndValidateStatus(kurikulum);
        kurikulum.setIdKurikulum(id);
        return kurikulumDao.save(kurikulum);
    }

    public boolean exists(String id) { return kurikulumDao.existsById(id); }

    public void delete(String id) { kurikulumDao.deleteById(id); }

    public Kurikulum updateStatus(String id, String status) {
        String normalized = normalizeStatus(status);
        validateStatus(normalized);
        if (!kurikulumDao.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Kurikulum tidak ditemukan");
        }
        int updated = kurikulumDao.updateStatus(id, normalized);
        if (updated == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Kurikulum tidak ditemukan");
        }
        return kurikulumDao.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Kurikulum tidak ditemukan"));
    }

    private void normalizeAndValidateStatus(Kurikulum k) {
        String normalized = normalizeStatus(k.getStatus());
        validateStatus(normalized);
        k.setStatus(normalized);
    }

    private String normalizeStatus(String status) {
        if (status == null || status.trim().isEmpty()) {
            return "Aktif";
        }
        return status.trim();
    }

    private void validateStatus(String status) {
        if (!"Aktif".equals(status) && !"Tidak aktif".equals(status)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Status harus 'Aktif' atau 'Tidak aktif'"
            );
        }
    }

    private String generateNextId(String lastId) {
        int lastNumber = 0;
        if (lastId != null && lastId.matches("(?i)^KM\\d+$")) {
            try {
                lastNumber = Integer.parseInt(lastId.substring(2));
            } catch (NumberFormatException ignored) {
                lastNumber = 0;
            }
        }
        int next = lastNumber + 1;
        return String.format("KM%02d", next);
    }
}
