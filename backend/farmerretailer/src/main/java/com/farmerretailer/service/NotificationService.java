package com.farmerretailer.service;

import com.farmerretailer.entity.Notification;
import com.farmerretailer.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;




@Service
public class NotificationService {

    @Autowired
    private NotificationRepository repo;


    @Autowired
    private JavaMailSender mailSender;

    // -----------------------
    // FARMER NOTIFICATIONS
    // -----------------------
    public void notifyFarmer(Long farmerId, String message, String email) {
        System.out.println("🔔 notifyFarmer called");

        Notification n = new Notification();
        n.setFarmerId(farmerId);
        n.setMessage(message);
        repo.saveAndFlush(n);   // force DB commit
        System.out.println("✅ Notification committed");

        try {
            sendEmail(email, "Notification", message);
        } catch (Exception e) {
            System.out.println("❌ Email failed but notification saved: " + e.getMessage());
        }
    }


    // -----------------------
    // RETAILER NOTIFICATIONS
    // -----------------------
    public void notifyRetailer(Long retailerId, String message, String email) {
        System.out.println("🚀 notifyRetailer() ENTERED");

        Notification n = new Notification();
        n.setRetailerId(retailerId);
        n.setMessage(message);
        repo.saveAndFlush(n);
        System.out.println("✅ Retailer notification saved");

        try {
            sendEmail(email, "Notification", message);
        } catch (Exception e) {
            System.out.println("❌ Email failed but notification saved: " + e.getMessage());
        }
    }


    // -----------------------
    // EMAIL SENDER
    // -----------------------
    private void sendEmail(String to, String subject, String body) {
        SimpleMailMessage mail = new SimpleMailMessage();
        mail.setTo(to);
        mail.setSubject(subject);
        mail.setText(body);
        mailSender.send(mail);
    }

    // -----------------------
    // PRE-DEFINED EVENT METHODS
    // -----------------------
    public void registrationSuccessful(Long userId, String role, String email) {
        String msg = "Welcome! You have registered successfully.";
        if(role.equalsIgnoreCase("FARMER")) {
            notifyFarmer(userId, msg, email);
        } else if(role.equalsIgnoreCase("RETAILER")) {
            notifyRetailer(userId, msg, email);
        }
    }

    public void orderPlacedForFarmer(Long farmerId, String retailerName, String email) {
        String msg = "You have a new order from Retailer " + retailerName + ".";
        notifyFarmer(farmerId, msg, email);
    }

    public void orderStatusUpdatedForRetailer(Long retailerId, Long orderId, String status, String email) {
        String msg = "Your order #" + orderId + " status is now " + status + ".";
        notifyRetailer(retailerId, msg, email);
    }

    public void feedbackReceivedForFarmer(Long farmerId, String email) {
        String msg = "You have received new feedback on your product.";
        notifyFarmer(farmerId, msg, email);
    }

    public void documentVerificationSuccessful(Long farmerId, String email) {
        String msg = "Your documents have been verified successfully.";
        notifyFarmer(farmerId, msg, email);
    }
}
