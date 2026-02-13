package com.farmerretailer.entity;

public class OrderItemRequest {

    private Integer productId;
    private Integer farmerId;
    private Integer quantity;
    private Double price;

    public Integer getProductId() {
        return productId;
    }
    public void setProductId(Integer productId) {
        this.productId = productId;
    }

    public Integer getFarmerId() {
        return farmerId;
    }
    public void setFarmerId(Integer farmerId) {
        this.farmerId = farmerId;
    }

    public Integer getQuantity() {
        return quantity;
    }
    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Double getPrice() {
        return price;
    }
    public void setPrice(Double price) {
        this.price = price;
    }
}

