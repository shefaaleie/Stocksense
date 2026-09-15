package com.stocksense.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.stocksense.dto.DashboardResponseDTO;
import com.stocksense.repository.CategoryRepo;
import com.stocksense.repository.ProductRepo;

@Service
public class DashboardService {

	@Autowired
	private ProductRepo productRepo;
	
	@Autowired
	private CategoryRepo categoryRepo;
	
	
	public DashboardResponseDTO getDashboard() {
		DashboardResponseDTO response=new DashboardResponseDTO();
		
		response.setTotalCategories((int)categoryRepo.count());
		response.setTotalProducts((int)productRepo.count());
		response.setLowStockProducts(productRepo.getLowStockProductCount());
		response.setOutOfStockProducts(productRepo.getOutOfStockProductCount());
		response.setTotalStock(productRepo.getTotalStock());
		
		return response;
		
		
	}
}
