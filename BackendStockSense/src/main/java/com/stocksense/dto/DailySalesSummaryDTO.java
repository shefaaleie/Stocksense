package com.stocksense.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class DailySalesSummaryDTO {

    private LocalDate date;
    private Long totalSales;
    private Long totalUnitsSold;
    private BigDecimal totalRevenue;
}