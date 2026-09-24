package com.stocksense.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.stocksense.entity.SaleItemEntity;

@Repository
public interface SaleItemRepo extends JpaRepository<SaleItemEntity, Long> {
	
}
