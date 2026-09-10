package com.stocksense.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.stocksense.entity.CategoryEntity;
import com.stocksense.service.CategoryService;

@RestController
@RequestMapping("api/category")
public class CategoryController {

	@Autowired
	private CategoryService categoryService;

	@PostMapping("create")
	public CategoryEntity createCategory(@RequestBody CategoryEntity category) {
		return categoryService.addCategory(category);
	}

	@GetMapping("getAll")
	public List<CategoryEntity> getAllCategories() {
		return categoryService.getAllCategory();
	}
	
	@GetMapping("{id}")
	public CategoryEntity getCategoryById(@PathVariable Long id) {
		return categoryService.getCategoryById(id);
	}
	
	@PutMapping("{id}")
	public CategoryEntity updateCategory(@PathVariable Long id,@RequestBody CategoryEntity category) {
		return categoryService.updateCategory(id, category);
	}
	
	@DeleteMapping("{id}")
	public String deleteCategory(@PathVariable Long id) {
		Boolean deleted=categoryService.deleteCategory(id);
		if(deleted) {
			return "Category Deleted Succesfully!";
		}
		return "Couldn't Find Category!";
	}
	
}
