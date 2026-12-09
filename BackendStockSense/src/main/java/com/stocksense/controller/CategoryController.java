package com.stocksense.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.stocksense.dto.CategoryRequestDTO;
import com.stocksense.dto.CategoryResponseDTO;
import com.stocksense.service.CategoryService;

//@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("api/category")
public class CategoryController {

	@Autowired
	private CategoryService categoryService;

	@PostMapping("create")
	public CategoryResponseDTO createCategory(@RequestBody CategoryRequestDTO category) {
		return categoryService.addCategory(category);
	}

	@GetMapping("getAll")
	public List<CategoryResponseDTO> getAllCategories() {
		return categoryService.getAllCategory();
	}
	
	@GetMapping("{id}")
	public CategoryResponseDTO getCategoryById(@PathVariable Long id) {
		return categoryService.getCategoryById(id);
	}
	
	@PutMapping("{id}")
	public CategoryResponseDTO updateCategory(@PathVariable Long id,@RequestBody CategoryRequestDTO category) {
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
