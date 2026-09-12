package com.stocksense.dto;

import java.time.LocalDate;

import com.stocksense.entity.enums.StockTypeEnum;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StockTransactionResponseDTO {

    private Long stockTransactionId;

    private Long productId;

    private String productName;

    private StockTypeEnum type;

    private int quantity;

    private LocalDate date;
}