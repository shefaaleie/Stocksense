package com.stocksense.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.stocksense.service.AdminInitializationService;

@Configuration
public class AdminInitializer {

    @Bean
    CommandLineRunner initializeAdmin(
            AdminInitializationService adminInitializationService,
            @Value("${stocksense.bootstrap.admin.enabled:false}")
            boolean bootstrapEnabled,
            @Value("${stocksense.bootstrap.admin.email:}")
            String adminEmail,
            @Value("${stocksense.bootstrap.admin.password:}")
            String adminPassword) {

        return args -> {
            if (!bootstrapEnabled) {
                return;
            }

            adminInitializationService.initializeAdmin(
                    adminEmail,
                    adminPassword
            );
        };
    }
}