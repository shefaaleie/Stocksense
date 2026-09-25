package com.stocksense.dto;

import java.math.BigDecimal;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SalesSummaryDTO {

    private BigDecimal totalRevenue;
    private Long totalUnitsSold;
    private Long totalSales;
}