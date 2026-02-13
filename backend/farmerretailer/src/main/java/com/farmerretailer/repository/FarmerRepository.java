package com.farmerretailer.repository;

import com.farmerretailer.entity.Farmer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;


@Repository
public interface FarmerRepository extends JpaRepository<Farmer, Integer> {

    Farmer findByEmail(String email);

    @Modifying
    @Transactional
    @Query("UPDATE Farmer f SET f.verificationStatus = :status WHERE f.id = :farmerId")
    void updateVerificationStatus(Integer farmerId, String status);
}

