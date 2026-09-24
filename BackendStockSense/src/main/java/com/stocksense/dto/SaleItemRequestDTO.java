package com.stocksense.dto;

import java.math.BigDecimal;

import lombok.Data;

@Data
public class SaleItemRequestDTO {

	private Long productId;
	private int quantity;
	private BigDecimal sellingPrice;
}
