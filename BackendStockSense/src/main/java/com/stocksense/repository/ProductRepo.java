package com.stocksense.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.stocksense.entity.ProductEntity;

@Repository
public interface ProductRepo extends JpaRepository<ProductEntity, Long> {

	@Query("SELECT SUM(p.currentStock) FROM ProductEntity p")
	int getTotalStock();
	
	@Query("SELECT COUNT(p.currentStock) FROM ProductEntity p where p.currentStock BETWEEN 1 AND 10")
	int getLowStockProductCount();
	
	@Query("SELECT COUNT(p.currentStock) FROM ProductEntity p where p.currentStock=0")
	int getOutOfStockProductCount();
}
