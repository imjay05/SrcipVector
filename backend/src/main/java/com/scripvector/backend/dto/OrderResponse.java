package com.scripvector.backend.dto;

public record OrderResponse(String message, String orderId,
                            String symbol, String mode,
                            int qty, double price,
                            double amount, double walletBalance) {
}
