package com.stocksense.service;

import java.util.Locale;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.stocksense.entity.UserEntity;
import com.stocksense.entity.enums.UserRole;
import com.stocksense.entity.enums.UserStatus;
import com.stocksense.repository.UserRepository;

@Service
public class AdminBootstrapTransactionService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminBootstrapTransactionService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public void createAdminIfRequired(String email, String rawPassword) {

        if (email == null || email.isBlank()) {
            throw new IllegalStateException(
                    "Initial ADMIN email is missing."
            );
        }

        if (rawPassword == null || rawPassword.isBlank()) {
            throw new IllegalStateException(
                    "Initial ADMIN password is missing."
            );
        }

        if (userRepository.existsByRole(UserRole.ADMIN)) {
            return;
        }

        if (userRepository.count() > 0) {
            throw new IllegalStateException(
                    "Users already exist, but no ADMIN was found. "
                    + "Manual recovery is required."
            );
        }

        String normalizedEmail =
                email.trim().toLowerCase(Locale.ROOT);

        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new IllegalStateException(
                    "Initial ADMIN email is already registered."
            );
        }

        UserEntity admin = new UserEntity();

        admin.setEmail(normalizedEmail);
        admin.setPasswordHash(
                passwordEncoder.encode(rawPassword)
        );
        admin.setRole(UserRole.ADMIN);
        admin.setStatus(UserStatus.ACTIVE);

        userRepository.saveAndFlush(admin);
    }
}