package com.farmerretailer.repository;



import com.farmerretailer.entity.SupportTicket;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SupportTicketRepository extends JpaRepository<SupportTicket, Long> {
    List<SupportTicket> findByFarmerId(Long farmerId);
    List<SupportTicket> findByRetailerId(Long retailerId);
}

