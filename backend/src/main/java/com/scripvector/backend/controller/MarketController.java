package com.scripvector.backend.controller;

import com.scripvector.backend.dto.CompareResponse;
import com.scripvector.backend.dto.Quote;
import com.scripvector.backend.exception.ApiException;
import com.scripvector.backend.service.CompareService;
import com.scripvector.backend.service.MarketHours;
import com.scripvector.backend.service.MarketService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/market")
public class MarketController {
    private final MarketService market;
    private final MarketHours hours;
    private final CompareService compare;

    public MarketController(MarketService market, MarketHours hours, CompareService compare) {
        this.market = market; this.hours = hours; this.compare = compare;
    }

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

    @GetMapping("/compare")
    public CompareResponse compare(@RequestParam List<String> symbols) {
        return compare.compare(symbols);
    }
}
