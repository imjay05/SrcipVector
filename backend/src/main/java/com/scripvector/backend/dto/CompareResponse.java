package com.scripvector.backend.dto;

import java.util.List;

public record CompareResponse(int days, List<SeriesView> series, String best, String worst) {
}
