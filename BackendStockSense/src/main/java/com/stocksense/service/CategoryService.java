package com.stocksense.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.stocksense.entity.CategoryEntity;
import com.stocksense.repository.CategoryRepo;

@Service
public class CategoryService {

	@Autowired
	private CategoryRepo categoryRepo;

	public CategoryEntity addCategory(CategoryEntity category) {
		return categoryRepo.save(category);
	}

	public List<CategoryEntity> getAllCategory() {
		return categoryRepo.findAll();
	}

	public CategoryEntity getCategoryById(Long id) {
		return categoryRepo.findById(id).orElseThrow(() -> new RuntimeException("Category Not Found with Id:" + id));
	}

	public CategoryEntity updateCategory(Long id, CategoryEntity category) {
		CategoryEntity existingCategory = categoryRepo.findById(id)
				.orElseThrow(() -> new RuntimeException("Category Not Found with Id:" + id));

		if (existingCategory != null) {

			existingCategory.setCategoryName(category.getCategoryName());
			existingCategory.setStatus(category.getStatus());
			
			return categoryRepo.save(existingCategory);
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
