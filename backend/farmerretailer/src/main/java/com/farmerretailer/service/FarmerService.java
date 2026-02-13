package com.farmerretailer.service;

import com.farmerretailer.entity.Farmer;
import com.farmerretailer.service.NotificationService;
import com.farmerretailer.repository.FarmerRepository;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.beans.factory.annotation.Autowired;
import com.farmerretailer.service.NotificationService;
import org.springframework.transaction.annotation.Transactional;



import java.util.List;

@Service
public class FarmerService {

    private final FarmerRepository farmerRepository;
    private final PasswordEncoder passwordEncoder;

    private final NotificationService notificationService;

    // ✅ Constructor with all dependencies
    public FarmerService(FarmerRepository farmerRepository, PasswordEncoder passwordEncoder,NotificationService notificationService) {
        this.farmerRepository = farmerRepository;
        this.passwordEncoder = passwordEncoder;
        this.notificationService= notificationService;
    }

    // 🔒 Save farmer with encoded password
    @Transactional
    public Farmer saveFarmer(Farmer farmer) {
        System.out.println("🔥 saveFarmer() ENTERED");

        farmer.setPassword(passwordEncoder.encode(farmer.getPassword()));
        Farmer saved = farmerRepository.save(farmer);

        System.out.println("🔥 Farmer saved, calling notification");
        notificationService.notifyFarmer(
                saved.getId().longValue(),
                "Welcome! Your farmer account has been created successfully.",
                saved.getEmail()
        );

        return saved;
    }


    // Get all farmers
    public List<Farmer> getAllFarmers() {
        return farmerRepository.findAll();
    }

    // Get farmer by ID
    public Farmer getFarmerById(Integer id) {
        return farmerRepository.findById(id).orElse(null);
    }

    // Delete farmer
    public void deleteFarmer(Integer id) {
        farmerRepository.deleteById(id);
    }

    //Update Farmer
    public Farmer updateFarmer(Integer id, Farmer updatedFarmer) {
        Farmer farmer = farmerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Farmer not found"));

        farmer.setName(updatedFarmer.getName());
        farmer.setPhone(updatedFarmer.getPhone());
        farmer.setAddress(updatedFarmer.getAddress());

        return farmerRepository.save(farmer);
    }

    public boolean isEligibleToSell(Farmer farmer) {
        return "VERIFIED".equalsIgnoreCase(farmer.getVerificationStatus());
    }



}
