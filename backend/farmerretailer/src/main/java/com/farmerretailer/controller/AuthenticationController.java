package com.farmerretailer.controller;

import com.farmerretailer.security.JwtUtil;
import com.farmerretailer.service.FarmerDetailsService;
import com.farmerretailer.service.RetailerDetailsService;
import com.farmerretailer.service.NotificationService;
import com.farmerretailer.service.FarmerService;
import com.farmerretailer.entity.Farmer;
import com.farmerretailer.entity.Retailer;
import com.farmerretailer.repository.FarmerRepository;
import com.farmerretailer.repository.RetailerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;


import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000") // React frontend
public class AuthenticationController {

    @Autowired
    private FarmerRepository farmerRepository;

    @Autowired
    private RetailerRepository retailerRepository;

    @Autowired
    private FarmerService farmerService;

    @Autowired
    private NotificationService notificationService; // for retailer


    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private FarmerDetailsService farmerDetailsService;

    @Autowired
    private RetailerDetailsService retailerDetailsService;

    // ================= FARMER REGISTER =================
    @PostMapping("/register/farmer")
    public ResponseEntity<Map<String, String>> registerFarmer(
            @RequestBody Farmer farmer) {

        Map<String, String> response = new HashMap<>();

        if (farmerRepository.findByEmail(farmer.getEmail()) != null) {
            response.put("error", "Farmer email already exists");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }

        farmer.setPassword(passwordEncoder.encode(farmer.getPassword()));
        farmerRepository.save(farmer);

        response.put("message", "Farmer registered successfully");
        return ResponseEntity.ok(response);
    }

    // ================= RETAILER REGISTER =================
    @PostMapping("/register/retailer")
    public ResponseEntity<Map<String, String>> registerRetailer(
            @RequestBody Retailer retailer) {

        Map<String, String> response = new HashMap<>();

        if (retailerRepository.findByEmail(retailer.getEmail()) != null) {
            response.put("error", "Retailer email already exists");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }

        retailer.setPassword(passwordEncoder.encode(retailer.getPassword()));
        retailerRepository.save(retailer);
        Retailer saved = retailerRepository.save(retailer);
        notificationService.notifyRetailer(
                saved.getId().longValue(),
                "Welcome! Your retailer account has been created successfully.",
                saved.getEmail()
        );

        response.put("message", "Retailer registered successfully");
        return ResponseEntity.ok(response);
    }

    // ================= FARMER LOGIN =================
    @PostMapping("/login/farmer")
    public ResponseEntity<Map<String, String>> loginFarmer(
            @RequestBody AuthRequest request) {

        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getEmail(),
                            request.getPassword()
                    )
            );
        } catch (AuthenticationException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Invalid email or password");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }

        // ✅ Get farmer from DB
        Farmer farmer = farmerRepository.findByEmail(request.getEmail());

        // ✅ Generate token
        String token = jwtUtil.generateToken(
                farmer.getEmail(), "FARMER");

        // ✅ Send farmerId also
        Map<String, String> response = new HashMap<>();
        response.put("token", token);
        response.put("role", "FARMER");
        response.put("farmerId", farmer.getId().toString());

        return ResponseEntity.ok(response);
    }

    // ================= RETAILER LOGIN =================
    @PostMapping("/login/retailer")
    public ResponseEntity<Map<String, String>> loginRetailer(
            @RequestBody AuthRequest request) {

        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getEmail(),
                            request.getPassword()
                    )
            );
        } catch (AuthenticationException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Invalid email or password");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }

        // ✅ Get retailer from DB
        Retailer retailer = retailerRepository.findByEmail(request.getEmail());

        // ✅ Generate token
        String token = jwtUtil.generateToken(
                retailer.getEmail(), "RETAILER");

        // ✅ Include retailerId in response
        Map<String, String> response = new HashMap<>();
        response.put("token", token);
        response.put("role", "RETAILER");
        response.put("retailerId", retailer.getId().toString());

        return ResponseEntity.ok(response);
    }


    // ================= LOGIN DTO =================
    public static class AuthRequest {
        private String email;
        private String password;

        public String getEmail() {
            return email;
        }
        public void setEmail(String email) {
            this.email = email;
        }

        public String getPassword() {
            return password;
        }
        public void setPassword(String password) {
            this.password = password;
        }
    }
}
