package com.farmerretailer.service;

import com.farmerretailer.repository.OrdersDetailRepository;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;


@Service
public class AdminAnalyticsService {

    private final OrdersDetailRepository repo;

    public AdminAnalyticsService(OrdersDetailRepository repo) {
        this.repo = repo;
    }

    public Map<String, Object> getDashboardAnalytics() {
        Map<String, Object> map = new HashMap<>();

        map.put("totalRevenue", repo.sumTotalRevenue());
        map.put("monthlySales", repo.getMonthlySales());
        map.put("topProducts", repo.getTopProducts());
        map.put("orderStatus", repo.getOrderStatusCount());

        return map;
    }
}
