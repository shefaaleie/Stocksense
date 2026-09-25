package com.stocksense.repository;

import java.math.BigDecimal;
import java.time.LocalDate;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;


import com.stocksense.entity.SaleEntity;

@Repository
public interface SaleRepo extends JpaRepository<SaleEntity, Long> {
	
	@Query("""
		    SELECT COALESCE(SUM(s.totalAmount), 0)
		    FROM SaleEntity s
		    WHERE s.date BETWEEN :from AND :to
		""")
		BigDecimal getTotalRevenue(
		        @Param("from") LocalDate from,
		        @Param("to") LocalDate to
		);
	
	@Query("""
		    SELECT COUNT(s)
		    FROM SaleEntity s
		    WHERE s.date BETWEEN :from AND :to
		""")
		Long getTotalSales(
		        @Param("from") LocalDate from,
		        @Param("to") LocalDate to
		);
}
