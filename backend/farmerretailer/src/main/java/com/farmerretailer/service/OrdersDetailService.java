package com.farmerretailer.service;

import com.farmerretailer.repository.RetailerRepository;
import com.farmerretailer.repository.ProductRepository;
import com.farmerretailer.repository.FarmerRepository;
import com.farmerretailer.repository.OrdersDetailRepository;

import com.farmerretailer.entity.Retailer;
import com.farmerretailer.entity.Product;
import com.farmerretailer.entity.Farmer;
import com.farmerretailer.entity.OrdersDetail;
import com.farmerretailer.entity.OrderRequest;
import com.farmerretailer.entity.OrderItemRequest;
import com.farmerretailer.service.PdfService;
import com.farmerretailer.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.*;

import java.util.ArrayList;
import java.util.List;


@Service
@Transactional
public class OrdersDetailService {

    private final OrdersDetailRepository ordersDetailRepository;
    private final ProductRepository productRepository;
    private final FarmerRepository farmerRepository;
    private final RetailerRepository retailerRepository;

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private PdfService pdfService;


    @Autowired
    private EmailService emailService;




    public OrdersDetailService(
            OrdersDetailRepository ordersDetailRepository,
            ProductRepository productRepository,
            FarmerRepository farmerRepository,
            RetailerRepository retailerRepository
    ) {
        this.ordersDetailRepository = ordersDetailRepository;
        this.productRepository = productRepository;
        this.farmerRepository = farmerRepository;
        this.retailerRepository = retailerRepository;
    }

    public List<OrdersDetail> placeOrder(Integer retailerId, OrderRequest request) {

        // ✅ 1. Generate ONE orderId
        Integer orderId = (int) (System.currentTimeMillis() / 1000);

        // ✅ 2. Calculate totalAmount
        double totalAmount = 0;
        for (OrderItemRequest item : request.getOrderItems()) {
            totalAmount += item.getPrice() * item.getQuantity();
        }

        // ✅ 3. FETCH RETAILER (DECLARE HERE!)
        Retailer retailer = retailerRepository.findById(retailerId)
                .orElseThrow(() -> new RuntimeException("Retailer not found"));

        List<OrdersDetail> savedList = new ArrayList<>();

        // ✅ 4. Loop items
        for (OrderItemRequest item : request.getOrderItems()) {

            Product product = productRepository.findById(item.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            Farmer farmer = farmerRepository.findById(item.getFarmerId())
                    .orElseThrow(() -> new RuntimeException("Farmer not found"));

            OrdersDetail detail = new OrdersDetail();
            detail.setOrderId(orderId);
            detail.setRetailer(retailer);
            detail.setProduct(product);
            detail.setFarmer(farmer);
            Integer qty = item.getQuantity() != null ? item.getQuantity() : 1; // default 1
            detail.setQuantity(qty);
            detail.setPrice(item.getPrice());
            detail.setTotalAmount(totalAmount);

            savedList.add(ordersDetailRepository.save(detail));
        }
        // Pick the first farmer for notification, or loop if multiple farmers
        Farmer farmer = savedList.get(0).getFarmer();
        Retailer orderRetailer = savedList.get(0).getRetailer();


        notificationService.notifyFarmer(
                farmer.getId().longValue(),
                "New order received from " + orderRetailer.getName(),
                farmer.getEmail()
        );

        notificationService.notifyRetailer(
                retailer.getId().longValue(),
                "Your order placed successfully",
                retailer.getEmail()
        );

// ✅ Generate PDF
        byte[] pdf = pdfService.generateOrderInvoice(savedList);

// ✅ Send Email to Retailer
        emailService.sendEmailWithAttachment(
                retailer.getEmail(),
                "Order Confirmation",
                "Your order has been placed successfully. Please find the invoice attached.",
                pdf
        );


        return savedList;
    }


    public List<OrdersDetail> getOrdersByRetailer(Integer retailerId) {
        return ordersDetailRepository.findByRetailer_Id(retailerId);
    }

    public List<OrdersDetail> getOrdersByFarmer(Integer farmerId) {
        return ordersDetailRepository.findByFarmer_Id(farmerId);
    }

    /*public void updateOrderStatus(Integer id, String status) {
        ordersDetailRepository.updateStatus(id, status);
    }*/


        public void updateOrderStatus(Integer id, String status) {

            // ✅ Update
            ordersDetailRepository.updateStatus(id, status);

            OrdersDetail order = ordersDetailRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Order not found"));

            Retailer retailer = order.getRetailer();
            Farmer farmer = order.getFarmer();

            // ✅ Retailer notification
            notificationService.notifyRetailer(
                    retailer.getId().longValue(),
                    "Your order #" + order.getOrderId() + " status updated to " + status,
                    retailer.getEmail()
            );

        }



    public Map<String, Object> getFarmerAnalytics(Integer farmerId) {

        List<Object[]> summaryRows = ordersDetailRepository.getFarmerSummary(farmerId);
        Object[] summaryRow = summaryRows.isEmpty() ? new Object[]{0, 0.0, 0} : summaryRows.get(0);

        Map<String, Object> summary = new HashMap<>();
        summary.put("totalOrders", ((Number) summaryRow[0]).intValue());
        summary.put("totalRevenue", ((Number) summaryRow[1]).doubleValue());
        summary.put("totalQuantity", ((Number) summaryRow[2]).intValue());

        // Daily sales
        List<Map<String, Object>> dailySales = new ArrayList<>();
        List<Object[]> dailyRows = ordersDetailRepository.getDailyRevenue(farmerId);
        for (Object[] row : dailyRows) {
            Map<String, Object> map = new HashMap<>();
            map.put("date", row[0].toString());
            map.put("revenue", ((Number) row[1]).doubleValue());
            dailySales.add(map);
        }

        // Product sales
        List<Map<String, Object>> productSales = new ArrayList<>();
        List<Object[]> productRows = ordersDetailRepository.getProductSales(farmerId);
        for (Object[] row : productRows) {
            Map<String, Object> map = new HashMap<>();
            map.put("productName", row[0]);
            map.put("quantity", ((Number) row[1]).intValue());
            map.put("revenue", ((Number) row[2]).doubleValue());
            productSales.add(map);
        }

        Map<String, Object> result = new HashMap<>();
        result.put("summary", summary);
        result.put("dailySales", dailySales);
        result.put("productSales", productSales);

        return result;
    }

    public List<OrdersDetail> getOrdersByStatus(String status) {
        return ordersDetailRepository.findByStatus(status);
    }

    public List<OrdersDetail> getAllOrders() {
        return ordersDetailRepository.findAll();
    }

    public Map<String, Object> getRetailerAnalytics(Long retailerId) {
        Map<String, Object> data = new HashMap<>();

        data.put("totalOrders", ordersDetailRepository.countOrders(retailerId));
        data.put("totalProducts", ordersDetailRepository.totalProducts(retailerId));
        data.put("totalRevenue", ordersDetailRepository.totalRevenue(retailerId));
        data.put("todayRevenue", ordersDetailRepository.todayRevenue(retailerId));
        data.put("monthRevenue", ordersDetailRepository.monthRevenue(retailerId));

        List<Map<String, Object>> topProducts = ordersDetailRepository.topProducts(retailerId)
                .stream()
                .map(row -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("productName", row[0]);
                    m.put("quantity", row[1]);
                    return m;
                }).toList();

        data.put("topProducts", topProducts);

        List<Map<String, Object>> dailyRevenue = ordersDetailRepository.dailyRevenue(retailerId)
                .stream()
                .map(row -> {
                    Map<String, Object> m = new HashMap<>();
                    m.put("date", row[0].toString());
                    m.put("revenue", row[1]);
                    return m;
                }).toList();

        data.put("dailyRevenue", dailyRevenue);

        return data;
    }


}
