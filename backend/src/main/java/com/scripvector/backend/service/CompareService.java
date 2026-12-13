package com.scripvector.backend.service;

import com.scripvector.backend.dto.CompareResponse;
import com.scripvector.backend.dto.HistoryPoint;
import com.scripvector.backend.dto.SeriesView;
import com.scripvector.backend.exception.ApiException;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.time.Instant;
import java.time.ZoneId;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.stream.Collectors;

@Service
public class CompareService {
    private static final ZoneId IST = ZoneId.of("Asia/Kolkata");
    private static final int DAYS = 10;
    private static final long TTL_MS = 5 * 60_000;

    private record Cached(SeriesView series, long at) {}

    private final RestClient http = RestClient.builder().defaultHeader("User-Agent", "Mozilla/5.0").build();
    private final Map<String, Cached> cache = new ConcurrentHashMap<>();

    public CompareResponse compare(List<String> raw) {
        Set<String> symbols = raw.stream()
                                 .map(s -> s.trim().toUpperCase())
                                 .filter(s -> !s.isEmpty())
                                 .collect(Collectors.toCollection(LinkedHashSet::new));

        if (symbols.size() < 2 || symbols.size() > 5) {
            throw new ApiException(400, "Select 2 to 5 different stocks");
        }
        for (String s : symbols) {
            if (!MarketService.SYMBOLS.contains(s)) throw new ApiException(404, "Unknown symbol: " + s);
        }

        List<SeriesView> series = new ArrayList<>();
        try (var pool = Executors.newVirtualThreadPerTaskExecutor()) {
            List<Future<SeriesView>> futures = symbols.stream()
                                                      .map(s -> pool.submit(() -> seriesFor(s)))
                                                      .toList();

            for (var f : futures) series.add(f.get());
        } catch (ExecutionException e) {
            if (e.getCause() instanceof ApiException ae) throw ae;
            throw new ApiException(502, "Could not fetch history right now, try again");
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new ApiException(503, "Interrupted");
        }

        String best = series.stream()
                            .max(Comparator.comparingDouble(SeriesView::changePercent))
                            .get()
                            .symbol();

        String worst = series.stream()
                             .min(Comparator.comparingDouble(SeriesView::changePercent))
                             .get()
                             .symbol();

        return new CompareResponse(DAYS, series, best, worst);
    }

    private SeriesView seriesFor(String symbol) {
        Cached c = cache.get(symbol);

        if (c != null && System.currentTimeMillis() - c.at() < TTL_MS){
            return c.series();
        }

        SeriesView fresh = fetch(symbol);
        cache.put(symbol, new Cached(fresh, System.currentTimeMillis()));
        return fresh;
    }

    @SuppressWarnings("unchecked")
    private SeriesView fetch(String symbol) {
        try {
            Map<String, Object> body = http.get()
                                           .uri("https://query1.finance.yahoo.com/v8/finance/chart/{s}.NS?interval=1d&range=1mo", symbol)
                                           .retrieve()
                                           .body(Map.class);

            Map<String, Object> result = ((List<Map<String, Object>>)
                                          ((Map<String, Object>) body.get("chart")).get("result")).get(0);

            List<Number> ts = (List<Number>) result.get("timestamp");
            Map<String, Object> quote = ((List<Map<String, Object>>)
                                         ((Map<String, Object>) result.get("indicators")).get("quote")).get(0);

            List<Number> open = (List<Number>) quote.get("open");
            List<Number> close = (List<Number>) quote.get("close");

            List<HistoryPoint> all = new ArrayList<>();
            for (int i = 0; i < ts.size(); i++) {
                if (open.get(i) == null || close.get(i) == null) continue;   // holidays / gaps
                
                String date = Instant.ofEpochSecond(ts.get(i).longValue())
                                     .atZone(IST)
                                     .toLocalDate()
                                     .toString();

                all.add(new HistoryPoint(date, r2(open.get(i).doubleValue()), r2(close.get(i).doubleValue())));
            }

            if (all.size() < 2){
                throw new ApiException(502, "Not enough history for " + symbol);
            }

            List<HistoryPoint> last = all.subList(Math.max(0, all.size() - DAYS), all.size());
            double base = last.get(0).close();
            double end = last.get(last.size() - 1).close();
            double pct = base == 0 ? 0 : (end - base) / base * 100;
            return new SeriesView(symbol, List.copyOf(last), r2(pct));
        } catch (ApiException e) {
            throw e;
        } catch (Exception e) {
            throw new ApiException(502, "Could not fetch history for " + symbol);
        }
    }

    private static double r2(double v) {
        return Math.round(v * 100.0) / 100.0;
    }
}
