package com.stocksense.dto;

import com.stocksense.entity.enums.CategoryStatus;

import lombok.Data;

@Data
public class CategoryResponseDTO {

	private Long categoryId;
	private String categoryName;
	private CategoryStatus status;
}
