package com.stocksense.entity;

import com.stocksense.entity.enums.CategoryStatus;

import jakarta.persistence.*;
import lombok.*;


@Getter
@Setter
@Entity
@NoArgsConstructor
@Table(name="category_tbl")
public class CategoryEntity {
	
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long categoryId;
	
	private String categoryName;
	
	@Enumerated(EnumType.STRING)
	private CategoryStatus  status; 

}
