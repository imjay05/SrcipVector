package com.scripvector.backend.dto;

public record CreatePaymentResponse(String orderId, long amount, String currency, String keyId) {
}
