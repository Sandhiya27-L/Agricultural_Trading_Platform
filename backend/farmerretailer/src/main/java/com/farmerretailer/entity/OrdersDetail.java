package com.farmerretailer.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "orders_detail")
public class OrdersDetail {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "order_id", nullable = false)
    private Integer orderId;

    @ManyToOne
    @JoinColumn(name = "retailer_id", nullable = false)
    private Retailer retailer;

    @ManyToOne
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @ManyToOne
    @JoinColumn(name = "farmer_id", nullable = false)
    private Farmer farmer;

    @Column(name = "quantity", nullable = false)
    private Integer quantity;

    @Column(nullable = false)
    private Double price;

    @Column(name = "total_amount", nullable = false)
    private Double totalAmount;

    @Column(nullable = false)
    private String status = "Placed";

    @Column(name = "created_at", updatable = false, insertable = false)
    private java.time.LocalDateTime createdAt;

    @Column(name = "rating")
    private Integer rating;   // 1 to 5

    @Column(name = "review", length = 255)
    private String review;

    @Column(name = "rated_at")
    private java.time.LocalDateTime ratedAt;


    // getters & setters
    public Integer getId() {
        return id;
    }

    public Integer getOrderId() {
        return orderId;
    }

    public Retailer getRetailer() {
        return retailer;
    }

    public Product getProduct() {
        return product;
    }

    public Farmer getFarmer() {
        return farmer;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public Double getPrice() {
        return price;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    // ===== SETTERS =====
    public void setOrderId(Integer orderId) {
        this.orderId = orderId;
    }

    public void setRetailer(Retailer retailer) {
        this.retailer = retailer;
    }

    public void setProduct(Product product) {
        this.product = product;
    }

    public void setFarmer(Farmer farmer) {
        this.farmer = farmer;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public void setTotalAmount(Double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public java.time.LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public Integer getRating() {
        return rating;
    }

    public void setRating(Integer rating) {
        this.rating = rating;
    }

    public String getReview() {
        return review;
    }

    public void setReview(String review) {
        this.review = review;
    }

    public java.time.LocalDateTime getRatedAt() {
        return ratedAt;
    }

    public void setRatedAt(java.time.LocalDateTime ratedAt) {
        this.ratedAt = ratedAt;
    }


}

