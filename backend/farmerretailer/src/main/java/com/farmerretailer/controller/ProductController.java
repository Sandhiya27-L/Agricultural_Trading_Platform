package com.farmerretailer.controller;

import com.farmerretailer.entity.Product;
import com.farmerretailer.entity.Farmer;
import com.farmerretailer.service.ProductService;
import com.farmerretailer.service.FarmerService;
import com.farmerretailer.util.FileUploadUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.farmerretailer.repository.FarmerDocumentRepository;


import java.util.List;

@RestController
@RequestMapping("/products")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {

    private final ProductService productService;
    private final FarmerService farmerService;

    private final FarmerDocumentRepository farmerDocumentRepository;


    public ProductController(ProductService productService,
                             FarmerService farmerService,
                             FarmerDocumentRepository farmerDocumentRepository) {
        this.productService = productService;
        this.farmerService = farmerService;
        this.farmerDocumentRepository = farmerDocumentRepository;
    }


    // ========= SAVE PRODUCT WITH IMAGE =========
    @PostMapping(value = "/save/{farmerId}", consumes = "multipart/form-data")
    public ResponseEntity<?> saveProduct(
            @PathVariable Integer farmerId,
            @RequestParam String productName,
            @RequestParam String category,
            @RequestParam Double price,
            @RequestParam Integer quantity,
            @RequestParam(required = false) MultipartFile image
    ) throws Exception {

        boolean hasApprovedDoc =
                farmerDocumentRepository.existsByFarmerIdAndStatus(farmerId.longValue(), "APPROVED");

        if (!hasApprovedDoc) {
            return ResponseEntity
                    .status(HttpStatus.FORBIDDEN)
                    .body("At least one document must be approved to add products.");
        }

        // ✅ FETCH FARMER HERE
        Farmer farmer = farmerService.getFarmerById(farmerId);

        Product product = new Product();
        product.setProductName(productName);
        product.setCategory(category);
        product.setPrice(price);
        product.setQuantity(quantity);
        product.setFarmer(farmer);

        if (image != null && !image.isEmpty()) {
            String imageUrl = FileUploadUtil.saveFile(image);
            product.setImageUrl(imageUrl);
        }

        return ResponseEntity.ok(productService.saveProduct(product));
    }

    // ========= GET ALL PRODUCTS =========
    @GetMapping("/all")
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    // ========= GET PRODUCT BY ID =========
    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Integer id) {
        return productService.getProductById(id);
    }

    // ========= GET PRODUCTS BY FARMER =========
    @GetMapping("/farmer/{farmerId}")
    public List<Product> getProductsByFarmer(@PathVariable Integer farmerId) {
        Farmer farmer = farmerService.getFarmerById(farmerId);
        return productService.getProductsByFarmer(farmer);
    }

    // ========= DELETE PRODUCT =========
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteProduct(@PathVariable Integer id) {
        try {
            productService.deleteProduct(id);
            return ResponseEntity.ok("Product deleted successfully");
        }
        catch (RuntimeException ex) {
            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(ex.getMessage());
        }
    }

    // ========= UPDATE PRODUCT =========
    @PutMapping(value = "/update/{productId}", consumes = "multipart/form-data")
    public ResponseEntity<?> updateProduct(   // 🔴 CHANGED RETURN TYPE
                                              @PathVariable Integer productId,
                                              @RequestParam String productName,
                                              @RequestParam String category,
                                              @RequestParam Double price,
                                              @RequestParam Integer quantity,
                                              @RequestParam(required = false) MultipartFile image
    ) throws Exception {

        Product existingProduct = productService.getProductById(productId);

        if (existingProduct == null) {
            throw new RuntimeException("Product not found");
        }

        Long farmerId = existingProduct.getFarmer().getId().longValue();

        boolean hasApprovedDoc =
                farmerDocumentRepository.existsByFarmerIdAndStatus(farmerId, "APPROVED");

        if (!hasApprovedDoc) {
            return ResponseEntity
                    .status(HttpStatus.FORBIDDEN)
                    .body("At least one document must be approved to update products.");
        }



        existingProduct.setProductName(productName);
        existingProduct.setCategory(category);
        existingProduct.setPrice(price);
        existingProduct.setQuantity(quantity);

        if (image != null && !image.isEmpty()) {
            String imageUrl = FileUploadUtil.saveFile(image);
            existingProduct.setImageUrl(imageUrl);
        }

        return ResponseEntity.ok(productService.saveProduct(existingProduct));
    }
}
