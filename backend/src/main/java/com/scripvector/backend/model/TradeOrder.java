package com.scripvector.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document("orders")
public record TradeOrder(@Id String id,
                         @Indexed String userId,
                         String symbol,
                         int qty,
                         double price,
                         String mode,
                         Instant createdAt) {
}
