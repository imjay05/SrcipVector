package com.scripvector.backend.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record OrderRequest(
        @NotBlank String symbol,
        @Min(1) @Max(100000) int qty,
        @NotBlank @Pattern(regexp = "(?i)BUY|SELL", message = "must be BUY or SELL") String mode) {
}
