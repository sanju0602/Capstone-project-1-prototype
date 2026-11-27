package com.securesight.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

/**
 * Persisted security vulnerability document in MongoDB State Store
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "findings")
public class Finding {

    @Id
    private String id;
    private String commitSha;
    private String file;
    private String issue;
    private String severity; // Critical, High, Medium, Low
    private String status;   // Open, In Review, Resolved
    private String author;
    private int riskScore;   // 0 to 100
    private String cwe;
    private boolean elevatedScrutiny;
    private String explanation;
    private String suggestedFix;
    private Instant createdAt;
}
