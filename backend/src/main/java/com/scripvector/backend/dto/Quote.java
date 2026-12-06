package com.scripvector.backend.dto;

public record Quote(String symbol, double price,
                    double prevClose, double change,
                    double changePercent, long updatedAt) {
}
