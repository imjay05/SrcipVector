package com.scripvector.backend.service;

import com.scripvector.backend.dto.HoldingView;
import com.scripvector.backend.dto.OrderRequest;
import com.scripvector.backend.dto.OrderResponse;
import com.scripvector.backend.dto.Quote;
import com.scripvector.backend.exception.ApiException;
import com.scripvector.backend.model.Holding;
import com.scripvector.backend.model.TradeOrder;
import com.scripvector.backend.repository.HoldingRepository;
import com.scripvector.backend.repository.TradeOrderRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.locks.ReentrantLock;

@Service
public class TradeService {
    private final MarketService market;
    private final MarketHours hours;
    private final WalletService wallet;
    private final HoldingRepository holdings;
    private final TradeOrderRepository orders;
    private final ConcurrentHashMap<String, ReentrantLock> locks = new ConcurrentHashMap<>();

    public TradeService(MarketService market, MarketHours hours, WalletService wallet,
                        HoldingRepository holdings, TradeOrderRepository orders) {
        this.market = market; this.hours = hours; this.wallet = wallet;
        this.holdings = holdings; this.orders = orders;
    }

    public OrderResponse execute(String userId, OrderRequest request) {
        if (!hours.isOpen()) {
            throw new ApiException(400, "Market is closed. Trading hours: Mon-Fri 9:15 AM - 3:30 PM IST");
        }

        String symbol = request.symbol().trim().toUpperCase();
        String mode = request.mode().toUpperCase();
        int qty = request.qty();

        Quote quote = market.tradablePrice(symbol);          // price decided by server, not client
        long unitPaise = Math.round(quote.price() * 100);
        long amount = unitPaise * qty;

        ReentrantLock lock = locks.computeIfAbsent(userId, k -> new ReentrantLock());
        lock.lock();
        try {
            if (mode.equals("BUY")) {
                buy(userId, symbol, qty, amount);
            } else {
                sell(userId, symbol, qty, amount);
            }

            TradeOrder saved = orders.save(new TradeOrder(null, userId, symbol, qty,
                    unitPaise / 100.0, mode, Instant.now()));
            return new OrderResponse("Order executed", saved.id(), symbol, mode, qty,
                    unitPaise / 100.0, amount / 100.0, wallet.balance(userId) / 100.0);
        } finally {
            lock.unlock();
        }
    }

    private void buy(String userId, String symbol, int qty, long amount) {
        if (!wallet.debit(userId, amount)) throw new ApiException(400, "Insufficient wallet balance");
        try {
            Holding h = holdings.findByUserIdAndSymbol(userId, symbol).orElse(null);
            Holding updated = h == null
                    ? new Holding(null, userId, symbol, qty, amount)
                    : new Holding(h.id(), userId, symbol, h.qty() + qty, h.investedPaise() + amount);
            holdings.save(updated);
        } catch (RuntimeException e) {
            wallet.credit(userId, amount);                   // refund if holding update failed
            throw e;
        }
    }

    private void sell(String userId, String symbol, int qty, long amount) {
        Holding h = holdings.findByUserIdAndSymbol(userId, symbol).orElse(null);

        if (h == null || h.qty() < qty) {
            throw new ApiException(400, "Not enough shares to sell");
        }

        long released = h.investedPaise() * qty / h.qty();
        int left = h.qty() - qty;

        if (left == 0) {
            holdings.delete(h);
        } else {
            holdings.save(new Holding(h.id(), userId, symbol, left, h.investedPaise() - released));
        }

        wallet.credit(userId, amount);
    }

    public List<HoldingView> holdings(String userId) {
        return holdings.findByUserId(userId).stream().map(h -> {
            Quote q = market.latest(h.symbol());
            double invested = h.investedPaise() / 100.0;
            double avg = invested / h.qty();
            double price = q != null ? q.price() : avg;
            double current = price * h.qty();
            double pnl = current - invested;
            double pnlPct = invested == 0 ? 0 : pnl / invested * 100;
            double dayPct = q != null ? q.changePercent() : 0;

            return new HoldingView(h.symbol(), h.qty(), r2(avg), r2(price), pct(pnlPct), pct(dayPct),
                    pnl < 0, r2(invested), r2(current), r2(pnl));
        }).toList();
    }

    public List<TradeOrder> myOrders(String userId) {
        return orders.findByUserIdOrderByCreatedAtDesc(userId);
    }

    private static double r2(double v) {
        return Math.round(v * 100.0) / 100.0;
    }

    private static String pct(double v) {
        return String.format(Locale.ROOT, "%+.2f%%", v);
    }
}
