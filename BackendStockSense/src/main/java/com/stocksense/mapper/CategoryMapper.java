package com.stocksense.mapper;

import org.springframework.stereotype.Component;

import com.stocksense.dto.CategoryRequestDTO;
import com.stocksense.dto.CategoryResponseDTO;
import com.stocksense.entity.CategoryEntity;

@Component
public class CategoryMapper {

	public CategoryEntity toEntity(CategoryRequestDTO dto) {
		CategoryEntity category = new CategoryEntity();
		category.setCategoryName(dto.getCategoryName());
		category.setStatus(dto.getStatus());

		return category;
	}

	public CategoryResponseDTO toResponseDTO(CategoryEntity entity) {
		CategoryResponseDTO response = new CategoryResponseDTO();
		response.setCategoryId(entity.getCategoryId());
		response.setCategoryName(entity.getCategoryName());
		response.setStatus(entity.getStatus());
		return response;
	}
}
