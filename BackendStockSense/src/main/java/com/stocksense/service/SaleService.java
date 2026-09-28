package com.stocksense.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.stocksense.dto.ProductSalesAnalysisDTO;
import com.stocksense.dto.SaleItemRequestDTO;
import com.stocksense.dto.SaleRequestDTO;
import com.stocksense.dto.SaleResponseDTO;
import com.stocksense.entity.ProductEntity;
import com.stocksense.entity.SaleEntity;
import com.stocksense.entity.SaleItemEntity;
import com.stocksense.mapper.SaleMapper;
import com.stocksense.repository.ProductRepo;
import com.stocksense.repository.SaleItemRepo;
import com.stocksense.repository.SaleRepo;

import jakarta.transaction.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

@Service
public class SaleService {

	 @Autowired
	    private SaleRepo saleRepo;

	    @Autowired
	    private SaleItemRepo saleItemRepo;

	    @Autowired
	    private ProductRepo productRepo;

	    @Autowired
	    private SaleMapper saleMapper;
	
	    @Transactional
	    public SaleResponseDTO createSale(SaleRequestDTO dto) {

	    	if (dto.getItems() == null || dto.getItems().isEmpty()) {
	    	    throw new RuntimeException("Sale must contain at least one item");
	    	}
	    	
	    	SaleEntity sale = new SaleEntity();
	    	sale.setDate(LocalDate.now());

	    	
	    	List<SaleItemEntity> saleItems = new ArrayList<>();
	    	
	    	BigDecimal saleTotal = BigDecimal.ZERO;
	    	
	    	for (SaleItemRequestDTO itemDTO : dto.getItems()) {

	    		ProductEntity product = productRepo.findById(itemDTO.getProductId())
	    		        .orElseThrow(() ->
	    		                new RuntimeException(
	    		                        "Product Not Found with Id: " + itemDTO.getProductId()
	    		                )
	    		        );
	    		
	    		if (itemDTO.getQuantity() <= 0) {
	    		    throw new RuntimeException("Quantity must be greater than 0");
	    		}
	    		
	    		if (itemDTO.getSellingPrice() == null ||
	    		        itemDTO.getSellingPrice().compareTo(BigDecimal.ZERO) <= 0) {
	    		    throw new RuntimeException("Selling price must be greater than 0");
	    		}
	    		
	    		if (product.getCurrentStock() < itemDTO.getQuantity()) {
	    		    throw new RuntimeException(
	    		            "Not enough stock for product: " + product.getProductName()
	    		    );
	    		}
	    		
	    		SaleItemEntity saleItem = new SaleItemEntity();

	    		saleItem.setSale(sale);
	    		saleItem.setProduct(product);
	    		saleItem.setQuantity(itemDTO.getQuantity());
	    		saleItem.setSellingPrice(itemDTO.getSellingPrice());
	    		
	    		
	    		BigDecimal itemTotal = itemDTO.getSellingPrice()
	    		        .multiply(BigDecimal.valueOf(itemDTO.getQuantity()));

	    		saleItem.setTotalAmount(itemTotal);
	    		saleTotal = saleTotal.add(itemTotal);
	    		
	    		product.setCurrentStock(
	    		        product.getCurrentStock() - itemDTO.getQuantity()
	    		);

	    		productRepo.save(product);
	    		
	    		saleItems.add(saleItem);
	    	}
	    	
	    	sale.setTotalAmount(saleTotal);
	    	sale.setSaleItems(saleItems);
	    	
	    	SaleEntity savedSale = saleRepo.save(sale);
	    	List<SaleItemEntity> savedItems = saleItemRepo.saveAll(saleItems);
	    	savedSale.setSaleItems(savedItems);
	    	return saleMapper.toResponseDTO(savedSale);
	    }
	    
	    
	    public Page<SaleResponseDTO> getAllSales(
	            int page,
	            int size) {

	        Pageable pageable = PageRequest.of(
	                page,
	                size,
	                Sort.by("saleId").descending()
	        );

	        Page<SaleEntity> sales = saleRepo.findAll(pageable);

	        return sales.map(saleMapper::toResponseDTO);
	    }

	    public SaleResponseDTO getSaleById(Long id) {

	        SaleEntity sale = saleRepo.findById(id)
	                .orElseThrow(() ->
	                        new RuntimeException("Sale Not Found with Id: " + id)
	                );

	        return saleMapper.toResponseDTO(sale);
	    }
	    
	    public List<ProductSalesAnalysisDTO> getProductWiseSales(
	            LocalDate from,
	            LocalDate to) {

	        return saleItemRepo.getProductWiseSales(from, to);
	    }
	    
}
