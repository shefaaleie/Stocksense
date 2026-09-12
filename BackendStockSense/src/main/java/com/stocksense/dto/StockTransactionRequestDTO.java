package com.stocksense.dto;

import com.stocksense.entity.enums.StockTypeEnum;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StockTransactionRequestDTO {

    private Long productId;

    private StockTypeEnum type;

    private int quantity;
}