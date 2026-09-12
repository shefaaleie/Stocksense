package com.stocksense.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.stocksense.dto.StockTransactionRequestDTO;
import com.stocksense.dto.StockTransactionResponseDTO;
import com.stocksense.entity.ProductEntity;
import com.stocksense.entity.StockTransactionEntity;
import com.stocksense.mapper.StockTransactionMapper;
import com.stocksense.repository.ProductRepo;
import com.stocksense.repository.StockTransactionRepo;

@Service
public class StockTransactionService {

    @Autowired
    private StockTransactionRepo stockTransactionRepo;

    @Autowired
    private ProductRepo productRepo;

    @Autowired
    private StockTransactionMapper stockTransactionMapper;


    // CREATE
    public StockTransactionResponseDTO addStockTransaction(
            StockTransactionRequestDTO dto) {

        ProductEntity product = productRepo.findById(dto.getProductId())
                .orElseThrow(() ->
                    new RuntimeException(
                        "Product Not Found with Id: " + dto.getProductId()));

        StockTransactionEntity transaction =
                stockTransactionMapper.toEntity(dto, product);

        StockTransactionEntity savedTransaction =
                stockTransactionRepo.save(transaction);

        return stockTransactionMapper.toResponseDTO(savedTransaction);
    }


    // GET ALL
    public List<StockTransactionResponseDTO> getAllTransactions() {

        List<StockTransactionEntity> transactions =
                stockTransactionRepo.findAll();

        return transactions.stream()
                .map(stockTransactionMapper::toResponseDTO)
                .toList();
    }


    // GET BY ID
    public StockTransactionResponseDTO getTransactionById(Long id) {

        StockTransactionEntity transaction =
                stockTransactionRepo.findById(id)
                .orElseThrow(() ->
                    new RuntimeException(
                        "Stock Transaction Not Found with Id: " + id));

        return stockTransactionMapper.toResponseDTO(transaction);
    }
}