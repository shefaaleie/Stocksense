package com.stocksense.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.stocksense.dto.DailySalesSummaryDTO;
import com.stocksense.dto.SalesSummaryDTO;
import com.stocksense.repository.SaleItemRepo;
import com.stocksense.repository.SaleRepo;

@Service
public class AnalyticsService {

    @Autowired
    private SaleRepo saleRepo;

    @Autowired
    private SaleItemRepo saleItemRepo;

    public SalesSummaryDTO getSalesSummary(
            LocalDate from,
            LocalDate to) {

        SalesSummaryDTO response = new SalesSummaryDTO();

        response.setTotalRevenue(
                saleRepo.getTotalRevenue(from, to)
        );

        response.setTotalSales(
                saleRepo.getTotalSales(from, to)
        );

        response.setTotalUnitsSold(
                saleItemRepo.getTotalUnitsSold(from, to)
        );

        return response;
    }
    
    public List<DailySalesSummaryDTO> getDailySalesSummary(
            LocalDate from,
            LocalDate to) {

        return saleItemRepo.getDailySalesSummary(from, to);
    }
}