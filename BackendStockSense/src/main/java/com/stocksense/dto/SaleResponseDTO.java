package com.stocksense.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import lombok.Data;

@Data
public class SaleResponseDTO {
	
	private Long saleId;
    private BigDecimal totalAmount;
    private LocalDate date;
    private List<SaleItemResponseDTO> items;
	
}
