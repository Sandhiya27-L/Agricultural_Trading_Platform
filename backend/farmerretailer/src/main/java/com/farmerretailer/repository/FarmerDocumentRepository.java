package com.farmerretailer.repository;

import com.farmerretailer.entity.FarmerDocument;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FarmerDocumentRepository extends JpaRepository<FarmerDocument, Long> {
    List<FarmerDocument> findByStatus(String status);
    List<FarmerDocument> findByFarmerId(Long farmerId);

    boolean existsByFarmerIdAndStatus(Long farmerId, String status);

}

