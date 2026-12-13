package com.scripvector.backend.dto;

import java.util.List;

public record SeriesView(String symbol, List<HistoryPoint> points, double changePercent) {
}
