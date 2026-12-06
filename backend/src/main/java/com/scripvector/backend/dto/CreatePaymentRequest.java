package com.scripvector.backend.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;

public record CreatePaymentRequest(@Min(1) @Max(500000) long amount) {
}
