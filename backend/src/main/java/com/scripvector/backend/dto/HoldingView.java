package com.scripvector.backend.dto;

public record HoldingView(String name, int qty,
                          double avg, double price,
                          String net, String day,
                          boolean isLoss, double invested,
                          double currentValue, double pnl) {
}
