package com.securesight.controller;

import com.securesight.model.Finding;
import com.securesight.model.TelemetryRecord;
import com.securesight.repository.FindingRepository;
import com.securesight.repository.TelemetryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Spring Boot Core -> React Security Hub Feed Controller
 */
@RestController
@RequestMapping("/api/v1/sechub")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class SecurityHubFeedController {

    private final FindingRepository findingRepository;
    private final TelemetryRepository telemetryRepository;

    @GetMapping("/findings")
    public ResponseEntity<List<Finding>> getAllFindings() {
        return ResponseEntity.ok(findingRepository.findAll());
    }

    @GetMapping("/findings/severity/{severity}")
    public ResponseEntity<List<Finding>> getFindingsBySeverity(@PathVariable String severity) {
        return ResponseEntity.ok(findingRepository.findBySeverity(severity));
    }

    @GetMapping("/telemetry")
    public ResponseEntity<List<TelemetryRecord>> getRecentTelemetry() {
        return ResponseEntity.ok(telemetryRepository.findAll());
    }
}
