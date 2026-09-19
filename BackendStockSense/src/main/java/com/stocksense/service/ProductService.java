package com.stocksense.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.stocksense.dto.ProductRequestDTO;
import com.stocksense.dto.ProductResponseDTO;
import com.stocksense.entity.CategoryEntity;
import com.stocksense.entity.ProductEntity;
import com.stocksense.mapper.ProductMapper;
import com.stocksense.repository.CategoryRepo;
import com.stocksense.repository.ProductRepo;

@Service
public class ProductService {

	@Autowired
	private ProductRepo productRepo;

	@Autowired
	private ProductMapper productMap;

	@Autowired
	private CategoryRepo categoryRepo;

	public ProductResponseDTO addProduct(ProductRequestDTO dto) {

		CategoryEntity category = categoryRepo.findById(dto.getCategoryId())
				.orElseThrow(() -> new RuntimeException("Category Not Found with Id: " + dto.getCategoryId()));

		ProductEntity product = productMap.toEntity(dto, category);
		ProductEntity savedProduct = productRepo.save(product);
		return productMap.toResponseDTO(savedProduct);

	}

	public List<ProductResponseDTO> getAllProducts() {
		List<ProductEntity> products = productRepo.findAll();
		return products.stream().map(productMap::toResponseDTO).toList();

	}

	public ProductResponseDTO getProductById(Long id) {
		ProductEntity existingProduct = productRepo.findById(id)
				.orElseThrow(() -> new RuntimeException("Product Not Found with Id:" + id));

		return productMap.toResponseDTO(existingProduct);
	}
	
	public ProductResponseDTO updateProduct(Long id,ProductRequestDTO dto) {
		
		CategoryEntity category = categoryRepo.findById(dto.getCategoryId())
				.orElseThrow(() -> new RuntimeException("Category Not Found with Id: " + dto.getCategoryId()));
		
		
		ProductEntity product = productRepo.findById(id)
		        .orElseThrow(() ->
		            new RuntimeException("Product Not Found with Id: " + id));

		product.setCategory(category);
		product.setProductName(dto.getProductName());
		product.setPrice(dto.getPrice());
		product.setStatus(dto.getStatus());

		ProductEntity savedProduct = productRepo.save(product);

		return productMap.toResponseDTO(savedProduct);
		
	}
	
	public boolean deleteProduct(Long id) {
		boolean isProduct=productRepo.existsById(id);
		if(isProduct) {
			productRepo.deleteById(id);
			return true;
		}
		return false;
	}

}
