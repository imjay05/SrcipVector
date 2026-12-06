package com.scripvector.backend.repository;

import com.scripvector.backend.model.Holding;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface HoldingRepository extends MongoRepository<Holding, String> {
    List<Holding> findByUserId(String userId);
    Optional<Holding> findByUserIdAndSymbol(String userId, String symbol);
}
