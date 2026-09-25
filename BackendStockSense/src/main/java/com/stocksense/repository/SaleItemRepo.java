package com.stocksense.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

import com.stocksense.dto.DailySalesSummaryDTO;
import com.stocksense.dto.ProductSalesAnalysisDTO;
import com.stocksense.entity.SaleItemEntity;

@Repository
public interface SaleItemRepo extends JpaRepository<SaleItemEntity, Long> {
	
	  @Query("""
		        SELECT new com.stocksense.dto.ProductSalesAnalysisDTO(
		            si.product.productId,
		            si.product.productName,
		            SUM(si.quantity),
		            SUM(si.totalAmount)
		        )
		        FROM SaleItemEntity si
		        WHERE si.sale.date BETWEEN :from AND :to
		        GROUP BY si.product.productId, si.product.productName
		        ORDER BY SUM(si.quantity) DESC
		    """)
		    List<ProductSalesAnalysisDTO> getProductWiseSales(
		            @Param("from") LocalDate from,
		            @Param("to") LocalDate to
		    );
	  
	  //analytics
	  
	  @Query("""
			    SELECT COALESCE(SUM(si.quantity), 0)
			    FROM SaleItemEntity si
			    WHERE si.sale.date BETWEEN :from AND :to
			""")
			Long getTotalUnitsSold(
			        @Param("from") LocalDate from,
			        @Param("to") LocalDate to
			);
	
	  
	  
	  @Query("""
			    SELECT new com.stocksense.dto.DailySalesSummaryDTO(
			        si.sale.date,
			        COUNT(DISTINCT si.sale.saleId),
			        SUM(si.quantity),
			        SUM(si.totalAmount)
			    )
			    FROM SaleItemEntity si
			    WHERE si.sale.date BETWEEN :from AND :to
			    GROUP BY si.sale.date
			    ORDER BY si.sale.date
			""")
			List<DailySalesSummaryDTO> getDailySalesSummary(
			        @Param("from") LocalDate from,
			        @Param("to") LocalDate to
			);
}
