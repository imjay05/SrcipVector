package com.scripvector.backend.service;

import com.scripvector.backend.dto.Quote;
import com.scripvector.backend.exception.ApiException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.Semaphore;

@Service
public class MarketService {
    private static final Logger log = LoggerFactory.getLogger(MarketService.class);

    public static final List<String> SYMBOLS = List.of(
            "RELIANCE", "TCS", "HDFCBANK", "INFY", "ICICIBANK", "HINDUNILVR", "ITC", "SBIN", "BHARTIARTL", "KOTAKBANK",
            "LT", "AXISBANK", "ASIANPAINT", "MARUTI", "SUNPHARMA", "TITAN", "BAJFINANCE", "ULTRACEMCO", "NESTLEIND", "WIPRO",
            "HCLTECH", "NTPC", "POWERGRID", "ONGC", "TATASTEEL", "JSWSTEEL", "ADANIENT", "ADANIPORTS", "COALINDIA", "BAJAJFINSV",
            "TECHM", "INDUSINDBK", "HINDALCO", "DRREDDY", "CIPLA", "EICHERMOT", "GRASIM", "BRITANNIA", "DIVISLAB", "APOLLOHOSP",
            "HEROMOTOCO", "BPCL", "TATACONSUM", "SBILIFE", "HDFCLIFE", "BAJAJ-AUTO", "TRENT", "VEDL", "IOC", "PNB",
            "BANKBARODA", "DLF", "HAL", "PIDILITIND", "GAIL", "TATAPOWER", "ETERNAL", "JIOFIN", "IRCTC", "BEL", "MARICO", "HAVELLS",
            "DABUR", "GODREJCP", "AMBUJACEM", "MUTHOOTFIN", "CHOLAFIN", "LUPIN", "PERSISTENT", "CANBK", "RECLTD", "PFC", "INDIGO",
            "TVSMOTOR", "POLYCAB", "BHEL", "NMDC", "SAIL", "NHPC", "FEDERALBNK", "IDFCFIRSTB", "SIEMENS", "ABB", "COLPAL", "BERGEPAINT"
    );

    private static final long MAX_AGE_MS = 120_000;
    private static final long CLOSED_REFRESH_MS = 60_000;

    private final RestClient http = RestClient.builder().defaultHeader("User-Agent", "Mozilla/5.0").build();
    private final Map<String, Quote> latest = new ConcurrentHashMap<>();
    private final Semaphore gate = new Semaphore(10);
    private final MarketHours hours;
    private volatile long lastRefresh = 0;

    public MarketService(MarketHours hours) {
        this.hours = hours;
    }

    @Scheduled(initialDelay = 0, fixedDelayString = "${app.market.refresh-ms:8000}")
    public void refresh() {
        long now = System.currentTimeMillis();
        // market closed -> prices don't change, so don't hammer Yahoo
        if (!hours.isOpen() && !latest.isEmpty() && now - lastRefresh < CLOSED_REFRESH_MS) return;
        lastRefresh = now;
        try (var pool = Executors.newVirtualThreadPerTaskExecutor()) {
            for (String s : SYMBOLS) {
                pool.submit(() -> {
                    gate.acquireUninterruptibly();
                    try {
                        latest.put(s, fetch(s));
                    } catch (Exception e) {
                        log.debug("Quote failed for {}: {}", s, e.getMessage());
                    } finally {
                        gate.release();
                    }
                });
            }
        }
    }

    public List<Quote> all() {
        return SYMBOLS.stream()
                .map(latest::get)
                .filter(Objects::nonNull)
                .toList();
    }

    public Quote latest(String symbol) {
        return latest.get(symbol);
    }

    /** Price used for trading. Throws if symbol unknown or price is stale. */
    public Quote tradablePrice(String symbol) {
        if (!SYMBOLS.contains(symbol)) {
            throw new ApiException(404, "Unknown symbol: " + symbol);
        }

        Quote quote = latest.get(symbol);
        if (quote == null || System.currentTimeMillis() - quote.updatedAt() > MAX_AGE_MS) {
            throw new ApiException(503, "Live price not available right now, try again");
        }

        return quote;
    }

    @SuppressWarnings("unchecked")
    private Quote fetch(String symbol) {
        Map<String, Object> body = http.get()
                                            .uri("https://query1.finance.yahoo.com/v8/finance/chart/{s}.NS?interval=1m&range=1d", symbol)
                                            .retrieve()
                                            .body(Map.class);

        Map<String, Object> chart = (Map<String, Object>) body.get("chart");
        List<Map<String, Object>> result = (List<Map<String, Object>>) chart.get("result");
        Map<String, Object> meta = (Map<String, Object>) result.get(0).get("meta");
        double price = ((Number) meta.get("regularMarketPrice")).doubleValue();
        Object pc = meta.get("chartPreviousClose") != null ? meta.get("chartPreviousClose") : meta.get("previousClose");
        double prev = pc == null ? price : ((Number) pc).doubleValue();
        double change = price - prev;
        double pct = prev == 0 ? 0 : change / prev * 100;

        return new Quote(symbol, r2(price), r2(prev), r2(change), r2(pct), System.currentTimeMillis());
    }

    private static double r2(double v) {
        return Math.round(v * 100.0) / 100.0;
    }
}
