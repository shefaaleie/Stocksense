package com.stocksense.entity;

import java.time.LocalDate;

import com.stocksense.entity.enums.StockTypeEnum;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name="stock_transaction_tbl")
public class StockTransactionEntity {

	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long stockTransactionId;
	
	@ManyToOne
	@JoinColumn(name = "product_id")
	private ProductEntity product;
	
	@Enumerated(EnumType.STRING)
	private StockTypeEnum type;
	
	private int quantity;
	
	private LocalDate date;
	
}
