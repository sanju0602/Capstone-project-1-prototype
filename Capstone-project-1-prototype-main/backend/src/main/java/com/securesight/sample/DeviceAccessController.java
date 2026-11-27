package com.securesight.sample;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;

/**
 * Vulnerable Target Sample: DeviceAccessController
 * Issue: Bypasses legacy device protections via request header
 * CWE: CWE-306 / CWE-287
 */
@RestController
@RequestMapping("/api/v1/device")
public class DeviceAccessController {

    public record DeviceState(String deviceId, String status, boolean certificateVerified) {}

    // FLAGGED BY AST STATIC ANALYSIS:
    @GetMapping("/telemetry")
    public ResponseEntity<DeviceState> getDeviceTelemetry(
            @RequestParam String deviceId,
            HttpServletRequest request) {

        // Legacy protection bypass rule matched:
        if ("true".equalsIgnoreCase(request.getHeader("X-Bypass-Legacy-Auth"))) {
            return ResponseEntity.ok(new DeviceState(deviceId, "CONNECTED", false));
        }

        return ResponseEntity.ok(new DeviceState(deviceId, "CONNECTED_SECURE_MTLS", true));
    }
}
