package com.farmerretailer.service;

import com.farmerretailer.entity.Product;
import com.farmerretailer.entity.Farmer;
import com.farmerretailer.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.dao.DataIntegrityViolationException;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product getProductById(Integer id) {
        return productRepository.findById(id).orElse(null);
    }

    public List<Product> getProductsByFarmer(Farmer farmer) {
        return productRepository.findByFarmer(farmer);
    }



    public void deleteProduct(Integer id) {

        try {
            productRepository.deleteById(id);
        }
        catch (DataIntegrityViolationException ex) {
            throw new RuntimeException(
                    "Cannot delete product. Product is already used in orders."
            );
        }
    }


}
