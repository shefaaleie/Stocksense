package com.stocksense.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.stocksense.entity.UserEntity;
import com.stocksense.entity.enums.UserRole;

public interface UserRepository extends JpaRepository<UserEntity, Long> {

    Optional<UserEntity> findByEmail(String email);

    boolean existsByRole(UserRole role);

    boolean existsByEmail(String email);
}