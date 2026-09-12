package com.stocksense.mapper;

import java.time.LocalDate;

import org.springframework.stereotype.Component;

import com.stocksense.dto.StockTransactionRequestDTO;
import com.stocksense.dto.StockTransactionResponseDTO;
import com.stocksense.entity.ProductEntity;
import com.stocksense.entity.StockTransactionEntity;

@Component
public class StockTransactionMapper {

    public StockTransactionEntity toEntity(
            StockTransactionRequestDTO dto,
            ProductEntity product) {

        StockTransactionEntity transaction = new StockTransactionEntity();

        transaction.setProduct(product);
        transaction.setType(dto.getType());
        transaction.setQuantity(dto.getQuantity());
        transaction.setDate(LocalDate.now());

        return transaction;
    }

    public StockTransactionResponseDTO toResponseDTO(
            StockTransactionEntity entity) {

        StockTransactionResponseDTO response =
                new StockTransactionResponseDTO();

        response.setStockTransactionId(
                entity.getStockTransactionId());

        response.setProductId(
                entity.getProduct().getProductId());

        response.setProductName(
                entity.getProduct().getProductName());

        response.setType(entity.getType());

        response.setQuantity(entity.getQuantity());

        response.setDate(entity.getDate());

        return response;
    }
}