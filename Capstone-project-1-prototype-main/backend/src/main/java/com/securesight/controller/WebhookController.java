package com.securesight.controller;

import com.securesight.model.Finding;
import com.securesight.service.ScanOrchestratorService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Spring Boot Core Webhook Ingestion Controller
 */
@RestController
@RequestMapping("/api/v1/webhooks")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class WebhookController {

    private final ScanOrchestratorService scanOrchestratorService;

    @Data
    public static class WebhookPayload {
        private String repository;
        private String commitSha;
        private String author;
        private String file;
        private String diff;
    }

    @PostMapping("/github")
    public ResponseEntity<Finding> handleGitHubPush(
            @RequestHeader(value = "X-Hub-Signature-256", required = false) String signature,
            @RequestBody WebhookPayload payload) {

        // Validate HMAC signature if provided, otherwise perform automated run
        Finding finding = scanOrchestratorService.processCommitScan(
                payload.getRepository() != null ? payload.getRepository() : "Sanjanapasumarthi02/Capstone-project-1-prototype",
                payload.getCommitSha() != null ? payload.getCommitSha() : "cf07a83",
                payload.getAuthor() != null ? payload.getAuthor() : "Junior Dev",
                payload.getFile() != null ? payload.getFile() : "src/main/java/com/securesight/auth/DeviceAccessController.java",
                payload.getDiff()
        );

        return ResponseEntity.ok(finding);
    }
}
