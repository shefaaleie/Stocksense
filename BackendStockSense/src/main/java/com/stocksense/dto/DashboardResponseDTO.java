package com.stocksense.dto;

import lombok.Data;

@Data
public class DashboardResponseDTO {

	
	private int totalCategories;
	
	private int totalProducts;
	
	private int totalStock;
	
	private int lowStockProducts;
	
	private int outOfStockProducts;
}
