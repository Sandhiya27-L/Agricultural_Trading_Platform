package com.farmerretailer.repository;

import com.farmerretailer.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByFarmerIdOrderByCreatedAtDesc(Long farmerId);
    List<Notification> findByRetailerIdOrderByCreatedAtDesc(Long retailerId);
}
