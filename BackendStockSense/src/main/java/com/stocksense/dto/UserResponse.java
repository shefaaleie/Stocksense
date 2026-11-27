package com.stocksense.dto;

import com.stocksense.entity.UserEntity;
import com.stocksense.entity.enums.UserRole;
import com.stocksense.entity.enums.UserStatus;

public class UserResponse {

    private Long userId;
    private String email;
    private UserRole role;
    private UserStatus status;

    public UserResponse(UserEntity user) {
        this.userId = user.getUserId();
        this.email = user.getEmail();
        this.role = user.getRole();
        this.status = user.getStatus();
    }

    public Long getUserId() {
        return userId;
    }

    public String getEmail() {
        return email;
    }

    public UserRole getRole() {
        return role;
    }

    public UserStatus getStatus() {
        return status;
    }
}