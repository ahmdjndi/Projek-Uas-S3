package com.kurikulum.crud.dao;

import com.kurikulum.crud.entity.Kurikulum;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
public interface KurikulumDao extends JpaRepository<Kurikulum, String> {
    List<Kurikulum> findByIdProdi(Integer idProdi);

    @Modifying
    @Transactional
    @Query("UPDATE Kurikulum k SET k.status = :status WHERE k.idKurikulum = :id")
    int updateStatus(String id, String status);

    @Query(
            value = "SELECT id_kurikulum FROM kurikulum ORDER BY CAST(SUBSTRING(id_kurikulum, 3) AS UNSIGNED) DESC LIMIT 1",
            nativeQuery = true
    )
    String findLastIdKurikulum();
}
