package com.stocksense.entity;

import java.math.BigDecimal;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "sale_item_tbl")
public class SaleItemEntity {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long saleItemId;
	
	@ManyToOne
	@JoinColumn(name = "sale_id")
	private SaleEntity sale;
	
	@ManyToOne
    @JoinColumn(name = "product_id")
	private ProductEntity product;
	
	private int quantity;
	
	private BigDecimal sellingPrice;
	
	private BigDecimal totalAmount;
	
	
}
