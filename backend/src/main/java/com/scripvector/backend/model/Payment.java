package com.scripvector.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document("payments")
public class Payment {

    public enum Status {
        CREATED, PAID, FAILED
    }

    @Id
    private String id;

    private String userId;

    @Indexed(unique = true)
    private String razorpayOrderId;

    private String razorpayPaymentId;
    private long amountPaise;
    private Status status = Status.CREATED;

    private Instant createdAt = Instant.now();

    public Payment() {
    }

    public Payment(String userId, String razorpayOrderId, long amountPaise) {
        this.userId = userId;
        this.razorpayOrderId = razorpayOrderId;
        this.amountPaise = amountPaise;
    }

    public String getId() {
        return id;
    }

    public String getUserId() {
        return userId;
    }

    public String getRazorpayOrderId() {
        return razorpayOrderId;
    }

    public String getRazorpayPaymentId() {
        return razorpayPaymentId;
    }

    public void setRazorpayPaymentId(String v) {
        this.razorpayPaymentId = v;
    }

    public long getAmountPaise() {
        return amountPaise;
    }

    public Status getStatus() {
        return status;
    }

    public void setStatus(Status s) {
        this.status = s;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
