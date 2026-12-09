package com.stocksense.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.stocksense.dto.DashboardResponseDTO;
import com.stocksense.service.DashboardService;


//@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class DashboardController {

	@Autowired
	private DashboardService dashService;
	
	@GetMapping("api/dashboard")
	public DashboardResponseDTO getDashboard() {
		return dashService.getDashboard();
	}
}
