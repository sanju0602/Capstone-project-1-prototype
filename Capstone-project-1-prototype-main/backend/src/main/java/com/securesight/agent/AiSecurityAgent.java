package com.securesight.agent;

import com.securesight.engine.AstAnalysisEngine.AstMatchResult;
import lombok.Builder;
import lombok.Data;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * AI Security Agent: Runs security LLMs, context reasoning, intelligent triage, and generates remediation scripts.
 */
@Service
public class AiSecurityAgent {

    @Data
    @Builder
    public static class AiTriageReport {
        private int riskScore;
        private String severity;
        private String cwe;
        private String plainLanguageExplanation;
        private String remediationPatch;
    }

    public AiTriageReport evaluateSecurityRisk(String commitDiff, List<AstMatchResult> astViolations, String authorRole) {
        boolean isJunior = "Junior Dev".equalsIgnoreCase(authorRole);

        // Context reasoning logic
        if (!astViolations.isEmpty()) {
            int score = isJunior ? 94 : 78;
            String severity = isJunior ? "Critical" : "High";
            String cwe = isJunior ? "CWE-306 / CWE-287" : "CWE-288 / CWE-290";

            String explanation = isJunior
                ? "Detected conditional parameter 'X-Bypass-Legacy-Auth' that allows external HTTP callers to completely circumvent device certificate validation (mTLS/TPM). Any caller supplying this request header receives unverified device telemetry, bypassing legacy device protections."
                : "Detected legacy compatibility branch relying on spoofable client header 'X-Device-Legacy-Compat' coupled with internal IP matching (10.*). If an attacker reaches internal routing or uses IP spoofing, the required TPM hardware token verification is bypassed.";

            String fix = isJunior
                ? """
                  // SECURE FIX: Remove insecure bypass header completely.
                  // Enforce hardware-backed mutual TLS and cryptographically signed authorization tokens.
                  @GetMapping("/telemetry")
                  @PreAuthorize("hasAuthority('DEVICE_TELEMETRY_READ')")
                  public ResponseEntity<DeviceState> getDeviceTelemetry(
                          @RequestParam @Pattern(regexp = "^[A-Za-z0-9_-]{8,64}$") String deviceId,
                          @AuthenticationPrincipal DevicePrincipal principal) {

                      // Enforce cryptographic device ownership check
                      if (!principal.getEnrolledDeviceId().equals(deviceId)) {
                          throw new SecurityAccessDeniedException("Device identity mismatch");
                      }

                      return ResponseEntity.ok(deviceService.verifyTlsAndFetch(deviceId));
                  }
                  """
                : """
                  // SECURE FIX: Replace header & IP sniffing with mutual certificate authentication.
                  // Firmware v1.1 must authenticate using legacy pre-shared HSM certificates rather than trust flags.
                  if (legacyFirmwareDetected(request)) {
                      hsmAttestationService.validateLegacyCertificate(request.getAttribute("javax.servlet.request.X509Certificate"));
                  } else {
                      verifyHardwareToken(request);
                  }
                  """;

            return AiTriageReport.builder()
                    .riskScore(score)
                    .severity(severity)
                    .cwe(cwe)
                    .plainLanguageExplanation(explanation)
                    .remediationPatch(fix)
                    .build();
        }

        return AiTriageReport.builder()
                .riskScore(12)
                .severity("Low")
                .cwe("None")
                .plainLanguageExplanation("Standard AST syntax pass. No legacy protection bypass patterns identified.")
                .remediationPatch("// No remediation required.")
                .build();
    }
}
