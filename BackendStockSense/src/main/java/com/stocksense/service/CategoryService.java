package com.stocksense.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.stocksense.dto.CategoryRequestDTO;
import com.stocksense.dto.CategoryResponseDTO;
import com.stocksense.entity.CategoryEntity;
import com.stocksense.mapper.CategoryMapper;
import com.stocksense.repository.CategoryRepo;

@Service
public class CategoryService {

	@Autowired
	private CategoryRepo categoryRepo;
	
	@Autowired
	private CategoryMapper categoryMap;

	public CategoryResponseDTO addCategory(CategoryRequestDTO category) {
		CategoryEntity entity=categoryMap.toEntity(category);
		CategoryEntity savedCategory=categoryRepo.save(entity);
		
		return categoryMap.toResponseDTO(savedCategory); 
	}

	public List<CategoryResponseDTO> getAllCategory() {
		
		List<CategoryEntity> categories=categoryRepo.findAll();
		return categories.stream().map(categoryMap::toResponseDTO).toList();
	}

	public CategoryResponseDTO getCategoryById(Long id) {
		CategoryEntity existingCategory=categoryRepo.findById(id).orElseThrow(() -> new RuntimeException("Category Not Found with Id:" + id));
		return categoryMap.toResponseDTO(existingCategory);
	}

	public CategoryResponseDTO updateCategory(Long id, CategoryRequestDTO category) {
		CategoryEntity existingCategory = categoryRepo.findById(id)
				.orElseThrow(() -> new RuntimeException("Category Not Found with Id:" + id));

		if (existingCategory != null) {

			existingCategory.setCategoryName(category.getCategoryName());
			existingCategory.setStatus(category.getStatus());
			
			return categoryMap.toResponseDTO(categoryRepo.save(existingCategory));
		}
		return null;
	}
	
	
	
	public Boolean deleteCategory(Long id) {
		if(categoryRepo.existsById(id)) {
			categoryRepo.deleteById(id);
			return true;
		}
		return null;
	}
	
}
