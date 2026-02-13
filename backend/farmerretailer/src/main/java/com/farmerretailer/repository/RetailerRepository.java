package com.farmerretailer.repository;

import com.farmerretailer.entity.Retailer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RetailerRepository extends JpaRepository<Retailer, Integer> {
    Retailer findByEmail(String email);
}

