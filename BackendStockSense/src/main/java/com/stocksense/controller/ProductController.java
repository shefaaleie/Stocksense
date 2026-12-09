package com.stocksense.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.stocksense.dto.ProductRequestDTO;
import com.stocksense.dto.ProductResponseDTO;
import com.stocksense.service.ProductService;
//@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("api/product")
public class ProductController {

	@Autowired
	private ProductService productService;
	
	
	@PostMapping("create")
	public ProductResponseDTO createProduct(@RequestBody ProductRequestDTO dto ) {
		return productService.addProduct(dto);
	}
	
	@GetMapping("getAll")
	public List<ProductResponseDTO> getAllProducts(){
		return productService.getAllProducts();
	}
	
	@GetMapping("{id}")
	public ProductResponseDTO getProductById(@PathVariable Long id) {
		return productService.getProductById(id);
	}
	
	@PutMapping("updateProduct/{id}")
	public  ProductResponseDTO updateProduct(@PathVariable Long id,@RequestBody ProductRequestDTO dto ) {
		return productService.updateProduct(id, dto);
	}
	
	@DeleteMapping("{id}")
	public String deleteProduct(@PathVariable Long id) {
		if(productService.deleteProduct(id)) {
			return "Product Deleted Successfully!";
		}
		return "Couldn't Find the Product";
	}
	
}
