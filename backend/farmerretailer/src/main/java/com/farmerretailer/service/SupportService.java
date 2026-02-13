package com.farmerretailer.service;


import com.farmerretailer.entity.SupportReply;
import com.farmerretailer.entity.SupportTicket;
import com.farmerretailer.repository.SupportReplyRepository;
import com.farmerretailer.repository.SupportTicketRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;


import java.util.List;

@Service
public class SupportService {

    private final SupportTicketRepository ticketRepo;
    private final SupportReplyRepository replyRepo;

    public SupportService(SupportTicketRepository ticketRepo, SupportReplyRepository replyRepo) {
        this.ticketRepo = ticketRepo;
        this.replyRepo = replyRepo;
    }

    public SupportTicket createTicket(SupportTicket ticket) {
        return ticketRepo.save(ticket);
    }

    public List<SupportTicket> getFarmerTickets(Long farmerId) {
        return ticketRepo.findByFarmerId(farmerId);
    }

    public List<SupportTicket> getRetailerTickets(Long retailerId) {
        return ticketRepo.findByRetailerId(retailerId);
    }

    public List<SupportTicket> getAllTickets() {
        return ticketRepo.findAll();
    }

    public SupportReply replyToTicket(SupportReply reply) {
        SupportTicket ticket = ticketRepo.findById(reply.getTicketId())
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        // Set ticket status
        ticket.setStatus("REPLIED");
        ticketRepo.save(ticket);

        // Map frontend "message" to backend "reply"
        SupportReply newReply = new SupportReply();
        newReply.setTicketId(reply.getTicketId());
        newReply.setAdminId(reply.getAdminId()); // optional, if you track which admin replied
        newReply.setReply(reply.getReply()); // ✅ correct
        // <-- this is the fix
        newReply.setRepliedAt(LocalDateTime.now());

        return replyRepo.save(newReply);
    }


    public void updateStatus(Long ticketId, String status) {
        SupportTicket ticket = ticketRepo.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));
        ticket.setStatus(status);
        ticketRepo.save(ticket);
    }


    public List<SupportReply> getReplies(Long ticketId) {
        return replyRepo.findByTicketId(ticketId);
    }
}
