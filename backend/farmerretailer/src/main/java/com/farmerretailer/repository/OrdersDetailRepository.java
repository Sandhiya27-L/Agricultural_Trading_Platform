package com.farmerretailer.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import com.farmerretailer.entity.OrdersDetail;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;


public interface OrdersDetailRepository extends JpaRepository<OrdersDetail, Integer> {

    List<OrdersDetail> findByOrderId(Integer orderId);

    // Corrected method
    List<OrdersDetail> findByRetailer_Id(Integer retailerId);

    List<OrdersDetail> findByFarmer_Id(Integer farmerId);

    // ⭐ FEEDBACK METHODS
    List<OrdersDetail> findByRetailer_IdAndRatingIsNotNull(Integer retailerId);
    List<OrdersDetail> findByFarmer_IdAndRatingIsNotNull(Integer farmerId);


    List<OrdersDetail> findByStatus(String status);




    @Modifying
    @Query("UPDATE OrdersDetail o SET o.status = :status WHERE o.id = :id")
    void updateStatus(@Param("id") Integer id, @Param("status") String status);

    @Query("""
    SELECT COUNT(o), COALESCE(SUM(o.totalAmount),0), COALESCE(SUM(o.quantity),0)
    FROM OrdersDetail o
    WHERE o.farmer.id = :farmerId
""")
    List<Object[]> getFarmerSummary(@Param("farmerId") Integer farmerId);


    @Query("""
            SELECT 
              DATE(o.createdAt),
              COALESCE(SUM(o.totalAmount),0)
            FROM OrdersDetail o
            WHERE o.farmer.id = :farmerId
            GROUP BY DATE(o.createdAt)
            ORDER BY DATE(o.createdAt)
            """)
    List<Object[]> getDailyRevenue(@Param("farmerId") Integer farmerId);


    @Query("""
        SELECT o.product.productName,
               COALESCE(SUM(o.quantity),0),
               COALESCE(SUM(o.totalAmount),0)
        FROM OrdersDetail o
        WHERE o.farmer.id = :farmerId
        GROUP BY o.product.productName
    """)
    List<Object[]> getProductSales(@Param("farmerId") Integer farmerId);

    // ===== ADMIN ANALYTICS =====

    // Total revenue
    // ✅ Total revenue
    @Query("SELECT COALESCE(SUM(o.totalAmount), 0) FROM OrdersDetail o")
    Double sumTotalRevenue();

    // ✅ Monthly sales
    @Query("""
    SELECT FUNCTION('MONTH', o.createdAt),
           FUNCTION('YEAR', o.createdAt),
           COALESCE(SUM(o.totalAmount),0)
    FROM OrdersDetail o
    GROUP BY FUNCTION('YEAR', o.createdAt), FUNCTION('MONTH', o.createdAt)
    ORDER BY FUNCTION('YEAR', o.createdAt), FUNCTION('MONTH', o.createdAt)
""")
    List<Object[]> getMonthlySales();

    // ✅ Top products
    @Query("""
    SELECT o.product.productName,
           COALESCE(SUM(o.quantity),0),
           COALESCE(SUM(o.totalAmount),0)
    FROM OrdersDetail o
    GROUP BY o.product.productName
    ORDER BY SUM(o.quantity) DESC
""")
    List<Object[]> getTopProducts();

    // ✅ Order status
    @Query("""
    SELECT o.status, COUNT(o)
    FROM OrdersDetail o
    GROUP BY o.status
""")
    List<Object[]> getOrderStatusCount();


    //Retailer
    @Query("SELECT COUNT(DISTINCT o.orderId) FROM OrdersDetail o WHERE o.retailer.id = :retailerId")
    Long countOrders(@Param("retailerId") Long retailerId);

    @Query("SELECT COALESCE(SUM(o.quantity),0) FROM OrdersDetail o WHERE o.retailer.id = :retailerId")
    Long totalProducts(@Param("retailerId") Long retailerId);

    @Query("SELECT COALESCE(SUM(o.totalAmount),0) FROM OrdersDetail o WHERE o.retailer.id = :retailerId")
    Double totalRevenue(@Param("retailerId") Long retailerId);

    @Query("""
        SELECT COALESCE(SUM(o.totalAmount),0)
        FROM OrdersDetail o
        WHERE o.retailer.id = :retailerId
          AND DATE(o.createdAt) = CURRENT_DATE
    """)
    Double todayRevenue(@Param("retailerId") Long retailerId);

    @Query("""
        SELECT COALESCE(SUM(o.totalAmount),0)
        FROM OrdersDetail o
        WHERE o.retailer.id = :retailerId
          AND FUNCTION('MONTH', o.createdAt) = FUNCTION('MONTH', CURRENT_DATE)
          AND FUNCTION('YEAR', o.createdAt) = FUNCTION('YEAR', CURRENT_DATE)
    """)
    Double monthRevenue(@Param("retailerId") Long retailerId);

    @Query("""
        SELECT o.product.productName, COALESCE(SUM(o.quantity),0)
        FROM OrdersDetail o
        WHERE o.retailer.id = :retailerId
        GROUP BY o.product.productName
        ORDER BY SUM(o.quantity) DESC
    """)
    List<Object[]> topProducts(@Param("retailerId") Long retailerId);

    @Query("""
        SELECT DATE(o.createdAt), COALESCE(SUM(o.totalAmount),0)
        FROM OrdersDetail o
        WHERE o.retailer.id = :retailerId
        GROUP BY DATE(o.createdAt)
        ORDER BY DATE(o.createdAt)
    """)
    List<Object[]> dailyRevenue(@Param("retailerId") Long retailerId);
}