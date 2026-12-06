package com.scripvector.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document("users")
public class User {
    @Id
    private String id;

    private String name;
    @Indexed(unique = true)
    private String email;

    private String passwordHash;
    private long walletBalancePaise;
    private Instant createdAt = Instant.now();

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public void setPasswordHash(String h) {
        this.passwordHash = h;
    }

    public long getWalletBalancePaise() {
        return walletBalancePaise;
    }

    public void setWalletBalancePaise(long v) {
        this.walletBalancePaise = v;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
