package com.stocksense.entity;

import java.math.BigDecimal;

import com.stocksense.entity.enums.ProductStatus;

import jakarta.persistence.*;

import lombok.Data;

@Entity
@Data
@Table(name="product_tbl")
public class ProductEntity {

	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long productId;
	
	private String productName;
	
	@ManyToOne
	@JoinColumn(name = "category_id")
	private CategoryEntity  category;
	
	private BigDecimal price;
	
	private int currentStock;
	
	@Enumerated(EnumType.STRING)
	private ProductStatus status;
	
}
