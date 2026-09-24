package com.stocksense.mapper;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.stocksense.dto.SaleItemResponseDTO;
import com.stocksense.dto.SaleResponseDTO;
import com.stocksense.entity.SaleEntity;

@Component
public class SaleMapper {

	@Autowired
	private SaleItemMapper saleItemMapper;

	public SaleResponseDTO toResponseDTO(SaleEntity entity) {

		SaleResponseDTO dto = new SaleResponseDTO();

		dto.setSaleId(entity.getSaleId());
		dto.setTotalAmount(entity.getTotalAmount());
		dto.setDate(entity.getDate());

		List<SaleItemResponseDTO> items = entity.getSaleItems().stream().map(saleItemMapper::toResponseDTO).toList();

		dto.setItems(items);

		return dto;
	}

}
