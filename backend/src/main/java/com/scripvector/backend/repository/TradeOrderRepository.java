package com.scripvector.backend.repository;

import com.scripvector.backend.model.TradeOrder;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TradeOrderRepository extends MongoRepository<TradeOrder, String> {
    List<TradeOrder> findByUserIdOrderByCreatedAtDesc(String userId);
}
