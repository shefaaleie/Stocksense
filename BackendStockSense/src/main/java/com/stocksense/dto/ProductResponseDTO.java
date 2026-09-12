package com.stocksense.dto;

import java.math.BigDecimal;

import com.stocksense.entity.enums.ProductStatus;

import lombok.Data;

@Data
public class ProductResponseDTO {

	private Long productId;

    private String productName;

    private Long categoryId;

    private String categoryName;

    private BigDecimal price;

    private int currentStock;

    private ProductStatus status;
    
    private String stockStatus;
}
