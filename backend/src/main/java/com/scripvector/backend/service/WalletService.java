package com.scripvector.backend.service;

import com.scripvector.backend.model.User;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.stereotype.Service;

@Service
public class WalletService {
    private final MongoTemplate mongo;
    public WalletService(MongoTemplate mongo) { this.mongo = mongo; }

    /** Returns false if balance is not enough. */
    public boolean debit(String userId, long paise) {
        Query q = Query.query(Criteria.where("id")
                       .is(userId)
                       .and("walletBalancePaise")
                       .gte(paise));

        return mongo.updateFirst(q, new Update().inc("walletBalancePaise", -paise), User.class)
                    .getModifiedCount() == 1;
    }

    public void credit(String userId, long paise) {
        mongo.updateFirst(Query.query(Criteria.where("id").is(userId)), new Update().inc("walletBalancePaise", paise), User.class);
    }

    public long balance(String userId) {
        User u = mongo.findById(userId, User.class);
        return u == null ? 0 : u.getWalletBalancePaise();
    }
}
