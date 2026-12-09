package com.stocksense.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.stocksense.dto.StockTransactionRequestDTO;
import com.stocksense.dto.StockTransactionResponseDTO;
import com.stocksense.service.StockTransactionService;


//@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("api/stock")
public class StockTransactionController {

    @Autowired
    private StockTransactionService stockTransactionService;


    @PostMapping("create")
    public StockTransactionResponseDTO createStockTransaction(
            @RequestBody StockTransactionRequestDTO dto) {

        return stockTransactionService.addStockTransaction(dto);
    }


    @GetMapping("getAll")
    public List<StockTransactionResponseDTO> getAllTransactions() {

        return stockTransactionService.getAllTransactions();
    }


    @GetMapping("{id}")
    public StockTransactionResponseDTO getTransactionById(
            @PathVariable Long id) {

        return stockTransactionService.getTransactionById(id);
    }
}