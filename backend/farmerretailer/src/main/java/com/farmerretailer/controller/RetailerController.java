package com.farmerretailer.controller;

import com.farmerretailer.entity.Retailer;
import com.farmerretailer.service.RetailerService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/retailers")
public class RetailerController {

    private final RetailerService retailerService;

    public RetailerController(RetailerService retailerService) {
        this.retailerService = retailerService;
    }

    // Save retailer
    @PostMapping("/save")
    public Retailer saveRetailer(@RequestBody Retailer retailer) {
        return retailerService.saveRetailer(retailer);
    }

    // Get all retailers
    @GetMapping("/all")
    public List<Retailer> getAllRetailers() {
        return retailerService.getAllRetailers();
    }

    // Get retailer by id
    @GetMapping("/{id}")
    public Retailer getRetailerById(@PathVariable Integer id) {
        return retailerService.getRetailerById(id);
    }

    // Delete retailer
    @DeleteMapping("/{id}")
    public String deleteRetailer(@PathVariable Integer id) {
        retailerService.deleteRetailer(id);
        return "Retailer deleted successfully";
    }

    //Update Profile
    @PutMapping("/{id}")
    public Retailer updateRetailer(
            @PathVariable Integer id,
            @RequestBody Retailer updatedRetailer) {

        return retailerService.updateRetailer(id, updatedRetailer);
    }

}
