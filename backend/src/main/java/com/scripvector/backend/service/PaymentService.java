package com.scripvector.backend.service;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.razorpay.Utils;
import com.scripvector.backend.dto.CreatePaymentResponse;
import com.scripvector.backend.dto.UserView;
import com.scripvector.backend.dto.VerifyPaymentRequest;
import com.scripvector.backend.exception.ApiException;
import com.scripvector.backend.model.Payment;
import com.scripvector.backend.repository.PaymentRepository;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class PaymentService {
    private final RazorpayClient client;
    private final String keyId;
    private final String keySecret;
    private final PaymentRepository payments;
    private final WalletService wallet;
    private final AuthService auth;

    public PaymentService(@Value("${razorpay.key-id}") String keyId,
                          @Value("${razorpay.key-secret}") String keySecret,
                          PaymentRepository payments,
                          WalletService wallet,
                          AuthService auth) throws RazorpayException {

        this.keyId = keyId;
        this.keySecret = keySecret;
        this.client = new RazorpayClient(keyId, keySecret);
        this.payments = payments;
        this.wallet = wallet;
        this.auth = auth;
    }

    public CreatePaymentResponse createOrder(String userId, long rupees) {
        long paise = rupees * 100;
        try {
            JSONObject opts = new JSONObject();
            opts.put("amount", paise);
            opts.put("currency", "INR");
            opts.put("receipt", "rcpt_" + System.currentTimeMillis());

            Order order = client.orders.create(opts);
            String orderId = order.get("id");
            payments.save(new Payment(userId, orderId, paise));
            return new CreatePaymentResponse(orderId, paise, "INR", keyId);
        } catch (RazorpayException e) {
            throw new ApiException(502, "Razorpay error: " + e.getMessage());
        }
    }

    public UserView verify(String userId, VerifyPaymentRequest request) {
        Payment p = payments.findByRazorpayOrderId(request.razorpayOrderId())
                            .orElseThrow(() -> new ApiException(404, "Unknown payment order"));

        if (!p.getUserId().equals(userId)) {
            throw new ApiException(403, "Not your payment");
        }

        if (p.getStatus() == Payment.Status.PAID) {
            return auth.me(userId);   // already credited
        }

        boolean valid;
        try {
            JSONObject a = new JSONObject();
            a.put("razorpay_order_id", request.razorpayOrderId());
            a.put("razorpay_payment_id", request.razorpayPaymentId());
            a.put("razorpay_signature", request.razorpaySignature());
            valid = Utils.verifyPaymentSignature(a, keySecret);
        } catch (RazorpayException e) {
            valid = false;
        }
        if (!valid) {
            p.setStatus(Payment.Status.FAILED);
            payments.save(p);
            throw new ApiException(400, "Payment signature verification failed");
        }

        p.setStatus(Payment.Status.PAID);
        p.setRazorpayPaymentId(request.razorpayPaymentId());
        payments.save(p);
        wallet.credit(userId, p.getAmountPaise());
        return auth.me(userId);
    }
}
