package com.stocksense.dto;

import java.util.List;

import lombok.Data;

@Data
public class SaleRequestDTO {

    private List<SaleItemRequestDTO> items;
}
