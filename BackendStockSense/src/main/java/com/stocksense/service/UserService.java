package com.stocksense.service;

import org.springframework.stereotype.Service;

import com.stocksense.entity.UserEntity;
import com.stocksense.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.stocksense.entity.enums.UserRole;
import com.stocksense.entity.enums.UserStatus;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    
    public UserEntity getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
    
    
    //creating a user
    public UserEntity createStaff(String email, String rawPassword) {

        if (userRepository.findByEmail(email).isPresent()) {
            throw new RuntimeException("Email already registered");
        }

        UserEntity user = new UserEntity();

        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(rawPassword));
        user.setRole(UserRole.STAFF);
        user.setStatus(UserStatus.ACTIVE);

        return userRepository.save(user);
    }
}