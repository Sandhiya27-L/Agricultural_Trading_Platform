package com.farmerretailer.controller;

import com.farmerretailer.entity.Farmer;
import com.farmerretailer.service.FarmerService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

    @RestController
    @RequestMapping("/farmers")
    public class FarmerController {

        private final FarmerService farmerService;

        public FarmerController(FarmerService farmerService) {
            this.farmerService = farmerService;
        }

        // Save farmer
        /*@PostMapping("/save")
        public Farmer saveFarmer(@RequestBody Farmer farmer) {

            return farmerService.saveFarmer(farmer);
        }*/
        @PostMapping("/save")
        public Farmer saveFarmer(@RequestBody Farmer farmer) {
            System.out.println("🔥 Controller reached");
            return farmerService.saveFarmer(farmer);
        }

        // Get all farmers
        @GetMapping("/all")
        public List<Farmer> getAllFarmers() {
            return farmerService.getAllFarmers();
        }

        // Get farmer by id
        @GetMapping("/{id}")
        public Farmer getFarmerById(@PathVariable Integer id) {
            return farmerService.getFarmerById(id);
        }

        // Delete farmer
        @DeleteMapping("/{id}")
        public String deleteFarmer(@PathVariable Integer id) {
            farmerService.deleteFarmer(id);
            return "Farmer deleted successfully";
        }

        //Edit Profile
        @PutMapping("/{id}")
        public Farmer updateFarmer(
                @PathVariable Integer id,
                @RequestBody Farmer updatedFarmer) {

            return farmerService.updateFarmer(id, updatedFarmer);
        }

    }
