package com.stocksense.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.stocksense.dto.DailySalesSummaryDTO;
import com.stocksense.dto.SalesSummaryDTO;
import com.stocksense.service.AnalyticsService;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "http://localhost:5173")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/summary")
    public SalesSummaryDTO getSalesSummary(
            @RequestParam LocalDate from,
            @RequestParam LocalDate to) {

        return analyticsService.getSalesSummary(from, to);
    }

    @GetMapping("/daily")
    public List<DailySalesSummaryDTO> getDailySalesSummary(
            @RequestParam LocalDate from,
            @RequestParam LocalDate to) {

        return analyticsService.getDailySalesSummary(from, to);
    }
}