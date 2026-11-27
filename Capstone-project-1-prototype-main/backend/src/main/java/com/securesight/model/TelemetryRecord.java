package com.securesight.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

/**
 * Persisted telemetry audit record in MongoDB State Store
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "telemetry_logs")
public class TelemetryRecord {

    @Id
    private String id;
    private String eventType;
    private String repository;
    private String commitHash;
    private String author;
    private long executionDurationMs;
    private String status;
    private String terminalOutput;
    private Instant timestamp;
}
