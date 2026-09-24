package com.stocksense.mapper;

import org.springframework.stereotype.Component;

import com.stocksense.dto.SaleItemResponseDTO;
import com.stocksense.entity.SaleItemEntity;


@Component
public class SaleItemMapper {

	  public SaleItemResponseDTO toResponseDTO(SaleItemEntity entity) {

	        SaleItemResponseDTO dto = new SaleItemResponseDTO();

	        dto.setSaleItemId(entity.getSaleItemId());
	        dto.setProductId(entity.getProduct().getProductId());
	        dto.setProductName(entity.getProduct().getProductName());
	        dto.setQuantity(entity.getQuantity());
	        dto.setSellingPrice(entity.getSellingPrice());
	        dto.setTotalAmount(entity.getTotalAmount());

	        return dto;
	    }
	
}
