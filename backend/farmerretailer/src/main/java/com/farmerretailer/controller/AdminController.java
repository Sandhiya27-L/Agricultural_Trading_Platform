package com.farmerretailer.controller;

import com.farmerretailer.entity.Farmer;
import com.farmerretailer.entity.Retailer;
import com.farmerretailer.entity.Product;
import com.farmerretailer.entity.OrdersDetail;
import com.farmerretailer.service.FarmerService;
import com.farmerretailer.service.RetailerService;
import com.farmerretailer.service.ProductService;
import com.farmerretailer.service.AdminAnalyticsService;
import com.farmerretailer.service.OrdersDetailService;
import com.farmerretailer.repository.ProductRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.TransactionSystemException;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.UnexpectedRollbackException;

import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    private final FarmerService farmerService;
    private final RetailerService retailerService;
    private final ProductService productService;

    private final AdminAnalyticsService service;


    private final OrdersDetailService ordersDetailService;

    @Autowired
    private ProductRepository productRepository;


    public AdminController(FarmerService farmerService, RetailerService retailerService,AdminAnalyticsService service, ProductService productService, OrdersDetailService ordersDetailService) {
        this.farmerService = farmerService;
        this.retailerService = retailerService;
        this.productService = productService;
        this.ordersDetailService = ordersDetailService;
        this.service = service;
    }



    // ==================== LIST FARMERS ====================
    @GetMapping("/farmers")
    public List<Farmer> getAllFarmers() {
        return farmerService.getAllFarmers();
    }

    // ==================== LIST RETAILERS ====================
    @GetMapping("/retailers")
    public List<Retailer> getAllRetailers() {
        return retailerService.getAllRetailers();
    }

    // ==================== DELETE FARMER ====================
    @DeleteMapping("/farmer/{id}")
    public ResponseEntity<String> deleteFarmer(@PathVariable Integer id) {
        try {
            farmerService.deleteFarmer(id);
            return ResponseEntity.ok("Farmer deleted successfully");
        } catch (DataIntegrityViolationException e) {
            // FK constraint failed: products/orders exist
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Cannot delete farmer. Farmer has associated products or orders.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to delete farmer");
        }
    }

    // ==================== DELETE RETAILER ====================
    @DeleteMapping("/retailer/{id}")
    public ResponseEntity<String> deleteRetailer(@PathVariable Integer id) {
        try {
            retailerService.deleteRetailer(id);
            return ResponseEntity.ok("Retailer deleted successfully");
        } catch (DataIntegrityViolationException e) {
            // FK constraint failed: orders exist
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Cannot delete retailer. Retailer has associated orders.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to delete retailer");
        }
    }

    // ==================== LIST PRODUCTS ====================
    @GetMapping("/products")
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    // ==================== DELETE PRODUCT ====================
    @DeleteMapping("/product/{id}")
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public ResponseEntity<String> deleteProduct(@PathVariable Integer id) {
        try {
            // fetch product first
            Product product = productRepository.findById(id).orElse(null);
            if (product == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Product not found");
            }

            // check if product is used in any orders
            boolean isUsedInOrders = productRepository.existsProductInOrders(id);
            if (isUsedInOrders) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body("Cannot delete product. Product is used in orders.");
            }

            // safe to delete
            productRepository.delete(product);
            productRepository.flush();

            return ResponseEntity.ok("Product deleted successfully");

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to delete product: " + e.getMessage());
        }
    }

    // ==================== LIST / FILTER ORDERS ====================
    @GetMapping("/orders")
    public ResponseEntity<List<?>> getOrders(
            @RequestParam(required = false) String status) {

        if (status != null && !status.isEmpty()) {
            return ResponseEntity.ok(ordersDetailService.getOrdersByStatus(status));
        }
        return ResponseEntity.ok(ordersDetailService.getAllOrders());
    }

    // ==================== UPDATE ORDER STATUS ====================
    @PutMapping("/orders/{id}/status")
    public ResponseEntity<String> updateStatus(@PathVariable Integer id,
                                               @RequestBody Map<String, String> body) {
        ordersDetailService.updateOrderStatus(id, body.get("status"));
        return ResponseEntity.ok("Status updated");
    }


    @GetMapping("/orders/all")
    public List<OrdersDetail> getAllOrders() {
        return ordersDetailService.getAllOrders();
    }


    @GetMapping("/dashboard")
    public Map<String, Object> getDashboard() {
        return service.getDashboardAnalytics();
    }

}
