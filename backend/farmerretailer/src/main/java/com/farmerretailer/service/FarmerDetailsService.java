package com.farmerretailer.service;

import com.farmerretailer.entity.Farmer;
import com.farmerretailer.repository.FarmerRepository;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class FarmerDetailsService implements UserDetailsService {

    private final FarmerRepository farmerRepository;

    public FarmerDetailsService(FarmerRepository farmerRepository) {
        this.farmerRepository = farmerRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Farmer farmer = farmerRepository.findByEmail(email);
        if (farmer == null) {
            throw new UsernameNotFoundException("Farmer not found with email: " + email);
        }

        // Return Spring Security User object
        return User.builder()
                .username(farmer.getEmail())
                .password(farmer.getPassword())
                .roles("FARMER") // Role can be used for authorization
                .build();
    }
}
