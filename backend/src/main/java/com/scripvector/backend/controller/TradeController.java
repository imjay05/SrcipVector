package com.scripvector.backend.controller;

import com.scripvector.backend.dto.HoldingView;
import com.scripvector.backend.dto.OrderRequest;
import com.scripvector.backend.dto.OrderResponse;
import com.scripvector.backend.model.TradeOrder;
import com.scripvector.backend.service.TradeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class TradeController {
    private final TradeService trade;

    public TradeController(TradeService trade) {
        this.trade = trade;
    }

    @PostMapping("/orders")
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse order(@RequestAttribute("userId") String userId, @Valid @RequestBody OrderRequest request) {
        return trade.execute(userId, request);
    }

    @GetMapping("/orders")
    public List<TradeOrder> orders(@RequestAttribute("userId") String userId) {
        return trade.myOrders(userId);
    }

    @GetMapping("/holdings")
    public List<HoldingView> holdings(@RequestAttribute("userId") String userId) {
        return trade.holdings(userId);
    }
}
