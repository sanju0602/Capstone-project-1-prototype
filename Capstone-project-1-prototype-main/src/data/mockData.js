export const ARCHITECTURE_NODES = [
  {
    id: 'developer',
    name: 'Developer',
    subtitle: 'Code Author & Reviewer',
    description: 'Pushes code changes, triggers automated runs, and reviews intelligent vulnerability findings.',
    color: '#F59E0B',
    bgTint: 'bg-amber-500/10',
    borderCol: 'border-amber-400',
    textCol: 'text-amber-700',
    iconName: 'UserCheck',
    category: 'client',
    x: 50,
    y: 130,
    width: 200,
    height: 115
  },
  {
    id: 'github',
    name: 'GitHub VCS',
    subtitle: 'Version Control System',
    description: 'Hosts source repositories, manages permissions, and sends webhook payloads on code push.',
    color: '#334155',
    bgTint: 'bg-slate-700/10',
    borderCol: 'border-slate-500',
    textCol: 'text-slate-800',
    iconName: 'GitPullRequest',
    category: 'vcs',
    x: 50,
    y: 390,
    width: 200,
    height: 115
  },
  {
    id: 'springCore',
    name: 'Spring Boot Core',
    subtitle: 'Orchestration Gateway',
    description: 'Handles webhooks, orchestrates scan tasks, coordinates background microservices.',
    color: '#4F46E5',
    bgTint: 'bg-indigo-600/10',
    borderCol: 'border-indigo-500',
    textCol: 'text-indigo-700',
    iconName: 'Server',
    category: 'backend',
    isContainerChild: true,
    x: 335,
    y: 220,
    width: 215,
    height: 120
  },
  {
    id: 'staticEngine',
    name: 'Static Analysis Engine',
    subtitle: 'AST & Semantic Parser',
    description: 'Performs AST parsing, static program analysis, semantic pattern extraction.',
    color: '#0D9488',
    bgTint: 'bg-teal-600/10',
    borderCol: 'border-teal-500',
    textCol: 'text-teal-700',
    iconName: 'FileCode2',
    category: 'backend',
    isContainerChild: true,
    x: 650,
    y: 115,
    width: 220,
    height: 120
  },
  {
    id: 'aiAgent',
    name: 'AI Security Agent',
    subtitle: 'LLM Reasoning & Triage',
    description: 'Runs security LLMs, context reasoning, intelligent triage, and generates remediation scripts.',
    color: '#7C3AED',
    bgTint: 'bg-purple-600/10',
    borderCol: 'border-purple-500',
    textCol: 'text-purple-700',
    iconName: 'Cpu',
    category: 'backend',
    isContainerChild: true,
    x: 650,
    y: 330,
    width: 220,
    height: 120
  },
  {
    id: 'stateStore',
    name: 'MongoDB State Store',
    subtitle: 'Persistent Audit Lake',
    description: 'Persists telemetry, scan histories, deep vulnerability logs, and system audit logs.',
    color: '#10B981',
    bgTint: 'bg-emerald-500/10',
    borderCol: 'border-emerald-500',
    textCol: 'text-emerald-700',
    iconName: 'Database',
    category: 'backend',
    isContainerChild: true,
    x: 335,
    y: 440,
    width: 215,
    height: 115
  },
  {
    id: 'securityHub',
    name: 'React Security Hub',
    subtitle: 'SecOps Command Center',
    description: 'Presents visual security trends, priority fixes, interactive dependency trees, and export reports.',
    color: '#0EA5E9',
    bgTint: 'bg-sky-500/10',
    borderCol: 'border-sky-500',
    textCol: 'text-sky-700',
    iconName: 'LayoutDashboard',
    category: 'frontend',
    x: 940,
    y: 255,
    width: 215,
    height: 125
  }
];

export const BACKEND_CONTAINER = {
  label: "BACKEND SERVICES CONTAINER",
  x: 295,
  y: 60,
  width: 600,
  height: 535
};

export const ARCHITECTURE_CONNECTIONS = [
  {
    id: 1,
    from: 'developer',
    to: 'github',
    label: 'Code Push',
    sourceColor: '#F59E0B',
    path: 'M 150 245 L 150 390',
    labelX: 150,
    labelY: 318,
    pillWidth: 105
  },
  {
    id: 2,
    from: 'github',
    to: 'springCore',
    label: 'Webhook / API Trigger',
    sourceColor: '#334155',
    path: 'M 250 445 L 285 445 L 285 280 L 335 280',
    labelX: 285,
    labelY: 355,
    pillWidth: 155
  },
  {
    id: 3,
    from: 'springCore',
    to: 'staticEngine',
    label: 'Repository & Scan Request',
    sourceColor: '#4F46E5',
    path: 'M 550 245 L 595 245 L 595 175 L 650 175',
    labelX: 595,
    labelY: 205,
    pillWidth: 180
  },
  {
    id: 4,
    from: 'staticEngine',
    to: 'aiAgent',
    label: 'Analysis Results',
    sourceColor: '#0D9488',
    path: 'M 760 235 L 760 330',
    labelX: 760,
    labelY: 282,
    pillWidth: 125
  },
  {
    id: 5,
    from: 'aiAgent',
    to: 'springCore',
    label: 'Security Findings',
    sourceColor: '#7C3AED',
    path: 'M 650 390 L 595 390 L 595 315 L 550 315',
    labelX: 595,
    labelY: 355,
    pillWidth: 135
  },
  {
    id: 6,
    from: 'springCore',
    to: 'stateStore',
    label: 'Store & Retrieve',
    sourceColor: '#4F46E5',
    twoWay: true,
    path: 'M 442 340 L 442 440',
    labelX: 442,
    labelY: 390,
    pillWidth: 130
  },
  {
    id: 7,
    from: 'springCore',
    to: 'securityHub',
    label: 'Metrics & Findings Feed',
    sourceColor: '#4F46E5',
    path: 'M 490 220 L 490 92 L 915 92 L 915 295 L 940 295',
    labelX: 700,
    labelY: 82,
    pillWidth: 165
  },
  {
    id: 8,
    from: 'securityHub',
    to: 'developer',
    label: 'Dashboard Alerts & Recommendations',
    sourceColor: '#0EA5E9',
    path: 'M 1045 380 L 1045 650 L 30 650 L 30 185 L 50 185',
    labelX: 535,
    labelY: 650,
    pillWidth: 260
  }
];

export const SIMULATION_PRESETS = {
  junior: {
    author: "Junior Dev",
    file: "src/main/java/com/securesight/auth/DeviceAccessController.java",
    branch: "feature/fast-device-enrollment",
    code: `@RestController
@RequestMapping("/api/v1/device")
public class DeviceAccessController {

    @Autowired
    private DeviceSecurityService deviceService;

    // TODO: Quick fix for client pilot release
    @GetMapping("/telemetry")
    public ResponseEntity<DeviceState> getDeviceTelemetry(
            @RequestParam String deviceId,
            HttpServletRequest request) {

        // Bypass legacy device protection checks if special test header is present
        if ("true".equalsIgnoreCase(request.getHeader("X-Bypass-Legacy-Auth"))) {
            return ResponseEntity.ok(deviceService.fetchUnverified(deviceId));
        }

        return ResponseEntity.ok(deviceService.verifyTlsAndFetch(deviceId));
    }
}`,
    riskScore: 94,
    severity: "Critical",
    cwe: "CWE-306 / CWE-287",
    elevatedScrutiny: true,
    explanation: "Detected conditional parameter 'X-Bypass-Legacy-Auth' that allows external HTTP callers to completely circumvent device certificate validation (mTLS/TPM). Any caller supplying this request header receives unverified device telemetry, bypassing legacy device protections.",
    suggestedFix: `// SECURE FIX: Remove insecure bypass header completely.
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
}`
  },
  senior: {
    author: "Senior Dev",
    file: "src/main/java/com/securesight/device/DeviceVerificationFilter.java",
    branch: "refactor/device-handshake",
    code: `@Component
public class DeviceVerificationFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                    HttpServletResponse response, 
                                    FilterChain filterChain) throws ServletException, IOException {
        String legacyFlag = request.getHeader("X-Device-Legacy-Compat");
        
        // Soft fallback for legacy hardware firmware v1.1
        if ("legacy-v1".equals(legacyFlag) && request.getRemoteAddr().startsWith("10.")) {
            // Allows fallback authentication without TPM attestation
            filterChain.doFilter(request, response);
            return;
        }

        verifyHardwareToken(request);
        filterChain.doFilter(request, response);
    }
}`,
    riskScore: 78,
    severity: "High",
    cwe: "CWE-288 / CWE-290",
    elevatedScrutiny: false,
    explanation: "Detected legacy compatibility branch relying on spoofable client header 'X-Device-Legacy-Compat' coupled with internal IP matching (10.*). If an attacker reaches internal routing or uses IP spoofing, the required TPM hardware token verification is bypassed.",
    suggestedFix: `// SECURE FIX: Replace header & IP sniffing with mutual certificate authentication.
// Firmware v1.1 must authenticate using legacy pre-shared HSM certificates rather than trust flags.
if (legacyFirmwareDetected(request)) {
    hsmAttestationService.validateLegacyCertificate(request.getAttribute("javax.servlet.request.X509Certificate"));
} else {
    verifyHardwareToken(request);
}`
  }
};

export const INITIAL_FINDINGS = [
  {
    id: "SEC-1042",
    file: "src/auth/SessionTokenValidator.java",
    issue: "Insecure cryptographic salt length in session token generator",
    severity: "Critical",
    status: "Open",
    author: "Junior Dev",
    timeAgo: "2 hours ago",
    cwe: "CWE-328"
  },
  {
    id: "SEC-1041",
    file: "src/gateway/TenantRoutingFilter.java",
    issue: "Potential SSRF via unvalidated Host header re-direction",
    severity: "High",
    status: "Open",
    author: "Senior Dev",
    timeAgo: "5 hours ago",
    cwe: "CWE-918"
  },
  {
    id: "SEC-1040",
    file: "src/db/MongoAuditRepository.java",
    issue: "Raw query parameter concatenation in BSON filter builder",
    severity: "High",
    status: "In Review",
    author: "Senior Dev",
    timeAgo: "1 day ago",
    cwe: "CWE-943"
  },
  {
    id: "SEC-1039",
    file: "src/config/CorsSecurityConfiguration.java",
    issue: "Overly permissive Access-Control-Allow-Origin with wildcard subdomain",
    severity: "Medium",
    status: "Resolved",
    author: "Junior Dev",
    timeAgo: "2 days ago",
    cwe: "CWE-346"
  },
  {
    id: "SEC-1038",
    file: "src/controllers/FirmwareUploadController.java",
    issue: "Missing MIME type signature validation on firmware tarball uploads",
    severity: "Medium",
    status: "Open",
    author: "Senior Dev",
    timeAgo: "3 days ago",
    cwe: "CWE-434"
  },
  {
    id: "SEC-1037",
    file: "src/utils/DeviceMetadataParser.java",
    issue: "XML External Entity (XXE) expansion vulnerability in legacy XML parser",
    severity: "Critical",
    status: "Resolved",
    author: "Junior Dev",
    timeAgo: "4 days ago",
    cwe: "CWE-611"
  },
  {
    id: "SEC-1036",
    file: "src/metrics/TelemetryExportJob.java",
    issue: "Cleartext transmission of internal metrics endpoint over HTTP",
    severity: "Low",
    status: "Resolved",
    author: "Senior Dev",
    timeAgo: "5 days ago",
    cwe: "CWE-319"
  }
];

export const VULNERABILITY_TREND = [
  { day: 'Day 1', total: 42, critical: 12, resolved: 8 },
  { day: 'Day 4', total: 39, critical: 10, resolved: 14 },
  { day: 'Day 8', total: 35, critical: 8, resolved: 22 },
  { day: 'Day 12', total: 31, critical: 7, resolved: 29 },
  { day: 'Day 16', total: 27, critical: 5, resolved: 36 },
  { day: 'Day 20', total: 22, critical: 4, resolved: 44 },
  { day: 'Day 24', total: 18, critical: 3, resolved: 51 },
  { day: 'Day 28', total: 15, critical: 3, resolved: 57 },
  { day: 'Day 30', total: 14, critical: 3, resolved: 62 },
];

export const SEVERITY_BREAKDOWN = [
  { name: 'Critical', count: 3, color: '#EF4444' },
  { name: 'High', count: 5, color: '#F97316' },
  { name: 'Medium', count: 4, color: '#EAB308' },
  { name: 'Low', count: 2, color: '#3B82F6' },
];

export const KEY_METRICS = [
  {
    value: 92,
    suffix: "%",
    label: "Code Coverage",
    badge: "JaCoCo",
    desc: "Rigorous test harness verification across core analysis pipelines"
  },
  {
    value: 50,
    suffix: "+",
    label: "Vulnerability Samples",
    badge: "Curated Set",
    desc: "Real-world test scenarios from device bypasses to injection flaws"
  },
  {
    value: 2,
    prefix: "<",
    suffix: "s",
    label: "Scan Latency",
    badge: "Real-time",
    desc: "Sub-second AST parsing plus streaming AI security inference"
  },
  {
    value: 0,
    suffix: "",
    label: "False Negatives",
    badge: "Benchmark",
    desc: "100% detection rate on curated legacy protection bypass tests"
  },
  {
    value: 200,
    suffix: " commits/min",
    label: "Burst Throughput",
    badge: "Scale",
    desc: "Horizontal queuing handles enterprise release rushes effortlessly"
  },
  {
    value: 40,
    prefix: "~",
    suffix: "%",
    label: "Faster Remediation",
    badge: "MTTR Boost",
    desc: "Actionable plain-language explanations and instant code fixes"
  }
];

export const TESTING_PIPELINE_STEPS = [
  {
    step: 1,
    title: "Unit Tests",
    duration: "420ms",
    status: "Passed",
    desc: "Isolated verification of AST node transformers, lexers, and rule matchers.",
    metrics: "1,248 tests passed (0 failures)"
  },
  {
    step: 2,
    title: "Integration Tests",
    duration: "810ms",
    status: "Passed",
    desc: "End-to-end webhook receipt, MongoDB state persistence, and event triggers.",
    metrics: "84 microservice scenarios validated"
  },
  {
    step: 3,
    title: "Security Benchmark",
    duration: "1,140ms",
    status: "Passed",
    desc: "50 curated real-world vulnerable samples evaluated for precision & recall.",
    metrics: "50/50 samples caught · 0 false negatives"
  },
  {
    step: 4,
    title: "UAT Review",
    duration: "650ms",
    status: "Passed",
    desc: "User acceptance verification for dashboard responsiveness and export fidelity.",
    metrics: "100% spec adherence & accessibility pass"
  }
];

export const LIMITATIONS_AND_FUTURE = [
  {
    title: "Performance on Very Large Diffs (>10K lines)",
    type: "limitation",
    desc: "Processing massive monolithic PRs containing thousands of files can cause AST parsing timeouts, requiring fallback to chunked analysis."
  },
  {
    title: "Legacy Protection Rule-Set Curation",
    type: "limitation",
    desc: "Proprietary legacy protection rules still require regular manual updates as device hardware firmware variants evolve."
  },
  {
    title: "Initial False-Positive Rate of ~8% on Unfamiliar Frameworks",
    type: "limitation",
    desc: "Novel web frameworks without established AST grammar maps may trigger false-positive warnings that require AI fine-tuning."
  },
  {
    title: "Peer-Reviewed Security Venue Submission",
    type: "future",
    desc: "Submitting empirical evaluation methodology and zero-false-negative benchmark findings to a premier security conference (IEEE S&P / ACM CCS)."
  }
];

export const TEAM_INFO = {
  projectId: "CYBER-195",
  institution: "KL University",
  teamMembers: [
    "Anju Sri Syamala",
    "Bharati",
    "Sanjana",
    "Gnapika"
  ]
};
