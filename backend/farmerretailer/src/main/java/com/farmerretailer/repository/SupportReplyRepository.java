package com.farmerretailer.repository;


import com.farmerretailer.entity.SupportReply;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SupportReplyRepository extends JpaRepository<SupportReply, Long> {
    List<SupportReply> findByTicketId(Long ticketId);
}

