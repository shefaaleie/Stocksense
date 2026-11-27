package com.stocksense.controller;

import com.stocksense.dto.CreateStaffRequest;
import com.stocksense.dto.UserResponse;
import com.stocksense.entity.UserEntity;
import com.stocksense.service.UserService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/staff")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserResponse> createStaff(
            @Valid @RequestBody CreateStaffRequest request) {

        String email = request.getEmail().trim().toLowerCase();

        UserEntity user = userService.createStaff(
                email,
                request.getPassword()
        );

        UserResponse response = new UserResponse(user);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}