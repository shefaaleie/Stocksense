package com.stocksense.controller;



import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.stocksense.dto.ProductSalesAnalysisDTO;
import com.stocksense.dto.SaleRequestDTO;
import com.stocksense.dto.SaleResponseDTO;
import com.stocksense.service.SaleService;

@RestController
@RequestMapping("/api/sales")
@CrossOrigin(origins = "http://localhost:5173")
public class SaleController {

    @Autowired
    private SaleService saleService;

    @PostMapping("/create")
    public SaleResponseDTO createSale(@RequestBody SaleRequestDTO dto) {
        return saleService.createSale(dto);
    }
    
    @GetMapping("/getAll")
    public List<SaleResponseDTO> getAllSales() {
        return saleService.getAllSales();
    }

    @GetMapping("/{id}")
    public SaleResponseDTO getSaleById(@PathVariable Long id) {
        return saleService.getSaleById(id);
    }
    
    @GetMapping("/analysis/product-wise")
    public List<ProductSalesAnalysisDTO> getProductWiseSales(
            @RequestParam LocalDate from,
            @RequestParam LocalDate to) {

        return saleService.getProductWiseSales(from, to);
    }
    
    
}
