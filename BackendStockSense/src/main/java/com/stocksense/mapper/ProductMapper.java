package com.stocksense.mapper;

import org.springframework.stereotype.Component;

import com.stocksense.dto.ProductRequestDTO;
import com.stocksense.dto.ProductResponseDTO;
import com.stocksense.entity.CategoryEntity;
import com.stocksense.entity.ProductEntity;

@Component
public class ProductMapper {

    public ProductEntity toEntity(ProductRequestDTO dto, CategoryEntity category) {

        ProductEntity product = new ProductEntity();

        product.setProductName(dto.getProductName());
        product.setCategory(category);
        product.setPrice(dto.getPrice());
        product.setStatus(dto.getStatus());

        return product;
    }

    public ProductResponseDTO toResponseDTO(ProductEntity entity) {

        ProductResponseDTO response = new ProductResponseDTO();

        response.setProductId(entity.getProductId());
        response.setProductName(entity.getProductName());

        response.setCategoryId(entity.getCategory().getCategoryId());
        response.setCategoryName(entity.getCategory().getCategoryName());

        response.setPrice(entity.getPrice());
        response.setCurrentStock(entity.getCurrentStock());
        response.setStatus(entity.getStatus());

        return response;
    }
}