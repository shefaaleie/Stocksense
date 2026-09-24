package com.stocksense.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.stocksense.entity.SaleEntity;

@Repository
public interface SaleRepo extends JpaRepository<SaleEntity, Long> {
}
