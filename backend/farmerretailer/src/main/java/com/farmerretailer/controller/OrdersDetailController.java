package com.farmerretailer.controller;

import com.farmerretailer.entity.OrdersDetail;
import com.farmerretailer.entity.OrderRequest;
import com.farmerretailer.entity.RatingRequest;
import com.farmerretailer.service.OrdersDetailService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import com.farmerretailer.repository.OrdersDetailRepository;
import org.springframework.beans.factory.annotation.Autowired;



import java.util.List;
import java.util.Map;


@RestController
@RequestMapping("/orders")
public class OrdersDetailController {

    private final OrdersDetailService service;

    @Autowired
    private OrdersDetailRepository ordersDetailRepository;


    public OrdersDetailController(OrdersDetailService service) {
        this.service = service;
    }

    @PostMapping("/place/{retailerId}")
    public List<OrdersDetail> placeOrder(
            @PathVariable Integer retailerId,
            @RequestBody OrderRequest request
    ) {
        return service.placeOrder(retailerId, request);
    }

    @GetMapping("/retailer/{retailerId}")
    public List<OrdersDetail> getOrdersByRetailer(@PathVariable Integer retailerId) {
        return service.getOrdersByRetailer(retailerId);
    }

    @GetMapping("/farmer/{farmerId}")
    public List<OrdersDetail> getFarmerOrders(@PathVariable Integer farmerId) {
        return service.getOrdersByFarmer(farmerId);
    }



    @GetMapping("/farmer/{farmerId}/analytics")
    public ResponseEntity<Map<String, Object>> getFarmerAnalytics(@PathVariable Integer farmerId) {
        Map<String, Object> analytics = service.getFarmerAnalytics(farmerId);
        return ResponseEntity.ok(analytics);
    }

    @PutMapping("/{id}/rating")
    public ResponseEntity<?> rateOrder(
            @PathVariable Integer id,
            @RequestBody RatingRequest request) {

        OrdersDetail order = ordersDetailRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (!order.getStatus().equalsIgnoreCase("Delivered")) {
            return ResponseEntity.badRequest().body("Order not delivered yet");
        }

        order.setRating(request.getRating());
        order.setReview(request.getReview());
        order.setRatedAt(LocalDateTime.now());

        ordersDetailRepository.save(order);
        return ResponseEntity.ok(order);
    }

    @GetMapping("/feedback/retailer/{retailerId}")
    public List<OrdersDetail> getRetailerFeedback(@PathVariable Integer retailerId) {
        return ordersDetailRepository.findByRetailer_IdAndRatingIsNotNull(retailerId);

    }

    @GetMapping("/feedback/farmer/{farmerId}")
    public List<OrdersDetail> getFarmerFeedback(@PathVariable Integer farmerId) {
        return ordersDetailRepository.findByFarmer_IdAndRatingIsNotNull(farmerId);
    }

    @GetMapping("/retailer/{retailerId}/analytics")
    public ResponseEntity<Map<String, Object>> getRetailerAnalytics(@PathVariable Long retailerId) {
        return ResponseEntity.ok(service.getRetailerAnalytics(retailerId));
    }


}

