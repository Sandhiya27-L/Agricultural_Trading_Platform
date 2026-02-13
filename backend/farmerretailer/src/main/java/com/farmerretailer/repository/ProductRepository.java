package com.farmerretailer.repository;

import com.farmerretailer.entity.Product;
import com.farmerretailer.entity.Farmer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Integer> {
    List<Product> findByFarmer(Farmer farmer);

    // Check if a product is used in any orders
    @Query("SELECT CASE WHEN COUNT(od) > 0 THEN true ELSE false END FROM OrdersDetail od WHERE od.product.productId = :productId")
    boolean existsProductInOrders(@Param("productId") Integer productId);

}


