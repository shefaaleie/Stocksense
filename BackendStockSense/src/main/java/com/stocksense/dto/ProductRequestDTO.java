package com.stocksense.dto;

import java.math.BigDecimal;

import com.stocksense.entity.enums.ProductStatus;

import lombok.Data;

@Data
public class ProductRequestDTO {

    private String productName;

    private Long categoryId;

    private BigDecimal price;

    private ProductStatus status;
}
