package com.securesight.sample;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

/**
 * Vulnerable Target Sample: DeviceVerificationFilter
 * Issue: Soft fallback allows bypassing TPM hardware attestation via spoofable header
 * CWE: CWE-288 / CWE-290
 */
@Component
public class DeviceVerificationFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
        String legacyFlag = request.getHeader("X-Device-Legacy-Compat");

        // FLAGGED: Spoofable header + IP prefix check bypasses hardware token assertion
        if ("legacy-v1".equals(legacyFlag) && request.getRemoteAddr() != null && request.getRemoteAddr().startsWith("10.")) {
            filterChain.doFilter(request, response);
            return;
        }

        verifyHardwareToken(request);
        filterChain.doFilter(request, response);
    }

    private void verifyHardwareToken(HttpServletRequest request) {
        // Enforces cryptographic TPM attestation
    }
}
