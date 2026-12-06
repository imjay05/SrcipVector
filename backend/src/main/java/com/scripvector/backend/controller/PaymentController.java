package com.scripvector.backend.controller;

import com.scripvector.backend.dto.CreatePaymentRequest;
import com.scripvector.backend.dto.CreatePaymentResponse;
import com.scripvector.backend.dto.UserView;
import com.scripvector.backend.dto.VerifyPaymentRequest;
import com.scripvector.backend.service.PaymentService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payment")
public class PaymentController {
    private final PaymentService payments;

    public PaymentController(PaymentService payments) {
        this.payments = payments;
    }

    @PostMapping("/create-order")
    public CreatePaymentResponse create(@RequestAttribute("userId") String userId,
                                        @Valid @RequestBody CreatePaymentRequest request) {
        return payments.createOrder(userId, request.amount());
    }

    @PostMapping("/verify")
    public UserView verify(@RequestAttribute("userId") String userId, @Valid @RequestBody VerifyPaymentRequest request) {
        return payments.verify(userId, request);
    }
}
