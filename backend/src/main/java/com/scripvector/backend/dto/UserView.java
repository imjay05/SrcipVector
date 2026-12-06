package com.scripvector.backend.dto;

import com.scripvector.backend.model.User;

public record UserView(String id, String name, String email, double walletBalance) {

    public static UserView from(User u) {
        return new UserView(u.getId(), u.getName(), u.getEmail(), u.getWalletBalancePaise() / 100.0);
    }

}
