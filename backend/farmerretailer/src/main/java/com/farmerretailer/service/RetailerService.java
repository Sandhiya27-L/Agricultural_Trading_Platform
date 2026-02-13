package com.farmerretailer.service;

import com.farmerretailer.entity.Retailer;
import com.farmerretailer.repository.RetailerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.farmerretailer.service.NotificationService;
import org.springframework.transaction.annotation.Transactional;


import java.util.List;

@Service
public class RetailerService {

    private final RetailerRepository retailerRepository;


    private final NotificationService notificationService;

    public RetailerService(RetailerRepository retailerRepository, NotificationService notificationService) {
        this.retailerRepository = retailerRepository;
        this.notificationService = notificationService;
    }

    @Transactional
    public Retailer saveRetailer(Retailer retailer) {
        System.out.println("🔥 saveRetailer() ENTERED");

        Retailer saved = retailerRepository.save(retailer);

        System.out.println("🔥 Retailer saved, calling notification");
        notificationService.notifyRetailer(
                saved.getId().longValue(),
                "Welcome! Your retailer account has been created successfully.",
                saved.getEmail()
        );

        return saved;
    }


    public List<Retailer> getAllRetailers() {
        return retailerRepository.findAll();
    }

    public Retailer getRetailerById(Integer id) {
        return retailerRepository.findById(id).orElse(null);
    }

    public void deleteRetailer(Integer id) {
        retailerRepository.deleteById(id);
    }

    public Retailer updateRetailer(Integer id, Retailer updatedRetailer) {
        Retailer retailer = retailerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Retailer not found"));

        retailer.setName(updatedRetailer.getName());
        retailer.setPhone(updatedRetailer.getPhone());
        retailer.setAddress(updatedRetailer.getAddress());

        return retailerRepository.save(retailer);
    }

}
