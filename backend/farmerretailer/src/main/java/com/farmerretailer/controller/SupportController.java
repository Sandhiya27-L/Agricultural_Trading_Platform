package com.farmerretailer.controller;


import com.farmerretailer.entity.SupportReply;
import com.farmerretailer.entity.SupportTicket;
import com.farmerretailer.service.SupportService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/support")
@CrossOrigin(origins = "http://localhost:3000")
public class SupportController {

    private final SupportService supportService;

    public SupportController(SupportService supportService) {
        this.supportService = supportService;
    }

    // Farmer creates ticket
    @PostMapping("/farmer/create")
    public SupportTicket createFarmerTicket(@RequestBody SupportTicket ticket) {
        return supportService.createTicket(ticket);
    }

    // Retailer creates ticket
    @PostMapping("/retailer/create")
    public SupportTicket createRetailerTicket(@RequestBody SupportTicket ticket) {
        return supportService.createTicket(ticket);
    }

    // Farmer tickets
    @GetMapping("/farmer/{farmerId}")
    public List<SupportTicket> getFarmerTickets(@PathVariable Long farmerId) {
        return supportService.getFarmerTickets(farmerId);
    }

    // Retailer tickets
    @GetMapping("/retailer/{retailerId}")
    public List<SupportTicket> getRetailerTickets(@PathVariable Long retailerId) {
        return supportService.getRetailerTickets(retailerId);
    }

    // Admin: all tickets
    @GetMapping("/admin/all")
    public List<SupportTicket> getAllTickets() {
        return supportService.getAllTickets();
    }

    // Admin reply
    @PostMapping("/admin/reply")
    public SupportReply replyToTicket(@RequestBody SupportReply reply) {
        return supportService.replyToTicket(reply);
    }

    // Get replies for a ticket
    @GetMapping("/replies/{ticketId}")
    public List<SupportReply> getReplies(@PathVariable Long ticketId) {
        return supportService.getReplies(ticketId);
    }

    @PutMapping("/admin/resolve/{id}")
    public void resolveTicket(@PathVariable Long id) {
        supportService.updateStatus(id, "RESOLVED");
    }

}
