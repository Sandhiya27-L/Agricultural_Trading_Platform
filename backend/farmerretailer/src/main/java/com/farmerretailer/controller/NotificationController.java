package com.farmerretailer.controller;

import com.farmerretailer.entity.Notification;
import com.farmerretailer.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    @Autowired
    private NotificationRepository repo;

    // -----------------------
    // GET ALL NOTIFICATIONS
    // -----------------------
    @GetMapping("/farmer/{id}")
    public List<Notification> getFarmerNotifications(@PathVariable Long id) {
        return repo.findByFarmerIdOrderByCreatedAtDesc(id);
    }

    @GetMapping("/retailer/{id}")
    public List<Notification> getRetailerNotifications(@PathVariable Long id) {
        return repo.findByRetailerIdOrderByCreatedAtDesc(id);
    }

    // -----------------------
    // MARK AS READ
    // -----------------------
    @PutMapping("/read/{id}")
    public void markRead(@PathVariable Long id) {
        Notification n = repo.findById(id).orElseThrow();
        n.setRead(true);
        repo.save(n);
    }
}
