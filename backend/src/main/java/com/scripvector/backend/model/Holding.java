package com.scripvector.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.mapping.Document;

@Document("user_holdings")
@CompoundIndex(name = "user_symbol", def = "{'userId':1,'symbol':1}", unique = true)
public record Holding(@Id String id,
                      String userId,
                      String symbol,
                      int qty,
                      long investedPaise) {
}
