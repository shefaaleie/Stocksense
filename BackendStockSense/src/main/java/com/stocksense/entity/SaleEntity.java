package com.stocksense.entity;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import jakarta.persistence.*;

import lombok.Data;

@Entity
@Data
@Table(name = "sale_tbl")
public class SaleEntity {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long saleId;
	private BigDecimal totalAmount;
	private LocalDate date;
	
	@OneToMany(mappedBy = "sale")
	private List<SaleItemEntity> saleItems;
}
