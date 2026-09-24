package com.stocksense.dto;

import java.math.BigDecimal;

import lombok.Data;

@Data
public class SaleItemResponseDTO {

	  private Long saleItemId;
	    private Long productId;
	    private String productName;
	    private int quantity;
	    private BigDecimal sellingPrice;
	    private BigDecimal totalAmount;
}
