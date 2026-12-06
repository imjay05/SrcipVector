package com.scripvector.backend.controller;

import com.scripvector.backend.dto.Quote;
import com.scripvector.backend.exception.ApiException;
import com.scripvector.backend.service.MarketHours;
import com.scripvector.backend.service.MarketService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/market")
public class MarketController {
    private final MarketService market;
    private final MarketHours hours;

    public MarketController(MarketService market, MarketHours hours) {
        this.market = market; this.hours = hours;
    }

    /** All 55 stocks, live. */
    @GetMapping("/stocks")
    public List<Quote> stocks() {
        return market.all();
    }

    @GetMapping("/stocks/{symbol}")
    public Quote one(@PathVariable String symbol) {
        Quote q = market.latest(symbol.toUpperCase());
        if (q == null) {
            throw new ApiException(404, "Symbol not found");
        }
        return q;
    }

    @GetMapping("/status")
    public Map<String, Boolean> status() {
        return Map.of("open", hours.isOpen());
    }
}
