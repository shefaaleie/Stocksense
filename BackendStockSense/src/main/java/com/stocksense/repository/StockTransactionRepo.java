package com.stocksense.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.stocksense.entity.StockTransactionEntity;

@Repository
public interface StockTransactionRepo extends JpaRepository<StockTransactionEntity, Long> {

}
