package com.farmerretailer.service;

import com.farmerretailer.entity.Retailer;
import com.farmerretailer.repository.RetailerRepository;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RetailerDetailsService implements UserDetailsService {

    private final RetailerRepository retailerRepository;

    public RetailerDetailsService(RetailerRepository retailerRepository) {
        this.retailerRepository = retailerRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Retailer retailer = retailerRepository.findByEmail(email);
        if (retailer == null) {
            throw new UsernameNotFoundException("Retailer not found with email: " + email);
        }

        // ⚡ Important: leave authorities empty, JWT filter assigns them
        return User.builder()
                .username(retailer.getEmail())
                .password(retailer.getPassword())
                .authorities(List.of(new SimpleGrantedAuthority("ROLE_RETAILER")))
                .build();
    }
}
