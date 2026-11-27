# SecureSight – AI-Powered Security Code Analysis Platform

> *"Closing the security blind spot, from commit to fix."*

**Project ID:** CYBER-195  
**Institution:** KL University  
**Research Team:** Anju Sri Syamala, Bharati, Sanjana, Gnapika  
**Release:** v2.4 (Latest Stable Release)

---

## 🛡️ Overview

SecureSight is an animated, high-performance security platform prototype designed to bridge the gap between rapid software deployment and manual security audits. By unifying **AST-based static pattern analysis** with an **autonomous AI security agent**, SecureSight intercepts commits at the VCS webhook layer, detects silent legacy device protection bypasses, and provides immediate plain-language explanations along with verified remediation code in **under 2 seconds**.

---

## ⚡ Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS (custom typography, colors, animations, responsive design)
- **Animation:** Framer Motion (packet tracers, word-by-word reveal, scroll triggers)
- **Charts:** Recharts (30-day MTTR vulnerability trend line, severity distribution bar chart)
- **Icons:** Lucide React
- **Client-Side Simulation:** Pure local mock datasets and real-time JavaScript timers (no external API keys or backends required)

---

## 🚀 Quickstart & Installation

Ensure you have **Node.js** (v18+ or v20+) and **npm** installed.

```bash
# 1. Clone or navigate to the project directory
cd securesight-platform

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open your browser at `http://localhost:5173`.

### Production Build
```bash
npm run build
npm run preview
```

---

## 🧭 Page Sections & Key Features

1. **HERO**
   - Animated word-by-word reveal headline.
   - Drifting background code tokens and a sweeping scanning line.
   - "Watch Live Demo" and "View Architecture" quick jump CTAs.
   - Version tag `v2.4 (Latest Stable Release)`.

2. **THE PROBLEM**
   - Three scroll-animated diagnostic cards:
     - **Scale Gap:** Repositories outgrow manual review bandwidth.
     - **Context Loss:** Security context undiscoverable from code diffs alone (e.g., subtle bypasses of hardware checks).
     - **Latency Risk:** Vulnerabilities hit production before audits trigger.

3. **ANIMATED SYSTEM ARCHITECTURE (Centerpiece)**
   - Complete vector topology containing:
     - `Developer` (Amber `#F59E0B`)
     - `GitHub VCS` (Dark slate `#334155`)
     - **BACKEND SERVICES CONTAINER** (Dashed boundary):
       - `Spring Boot Core` (Indigo `#4F46E5`)
       - `Static Analysis Engine` (Teal `#0D9488`)
       - `AI Security Agent` (Purple `#7C3AED`)
       - `MongoDB State Store` (Green `#10B981`)
     - `React Security Hub` (Blue `#0EA5E9`)
   - 8 sequential numbered arrows with non-overlapping horizontal pills:
     1. Developer -> GitHub VCS (`Code Push`)
     2. GitHub VCS -> Spring Boot Core (`Webhook / API Trigger`)
     3. Spring Boot Core -> Static Analysis Engine (`Repository & Scan Request`)
     4. Static Analysis Engine -> AI Security Agent (`Analysis Results`)
     5. AI Security Agent -> Spring Boot Core (`Security Findings`)
     6. Spring Boot Core <-> MongoDB State Store (`Store & Retrieve`)
     7. Spring Boot Core -> React Security Hub (`Metrics & Findings Feed`)
     8. React Security Hub -> Developer (`Dashboard Alerts & Recommendations`)
   - Sequential glowing packet animation matching source node colors.
   - Node pulse on packet arrival, hover inspection tooltip with node descriptions, and dimmed non-active nodes.
   - Interactive Play/Pause and 1x/2x speed controls.

4. **LIVE DEMO (Interactive Simulation)**
   - Commit simulator with Junior Dev and Senior Dev author profiles.
   - Prefilled vulnerable diff showing an HTTP request header bypass of legacy device protections.
   - 5-step animated execution pipeline with live terminal logging:
     - *a. Webhook received and authenticated*
     - *b. Commit diff parsed and normalized*
     - *c. AST analysis and pattern extraction*
     - *d. AI agent triage and risk scoring*
     - *e. Findings saved and pushed to dashboard*
   - Real-time synchronization lighting up corresponding nodes in the Architecture diagram.
   - Animated circular risk gauge (0–100), severity pill, plain-language assessment, and 1-click copyable remediation patch.
   - Elevated scrutiny banner triggered for Junior Dev commits.
   - Guaranteed scan execution time under 2 seconds.

5. **REACT SECURITY HUB DASHBOARD**
   - Dynamic KPI metric counters (Total Scans, Open Findings, Critical Issues, Mean Time to Remediation).
   - Recharts 30-day vulnerability resolution trend and severity breakdown.
   - Interactive priority fixes table with sortable columns, severity filters (All, Critical, High, Medium, Low), and instant search.
   - Real-time table injection with amber highlight animation upon completing a live scan.
   - In-browser client-side **CSV Report Export**.

6. **RESULTS AND METRICS**
   - Scroll-triggered animated counters:
     - **92%** Code Coverage (JaCoCo)
     - **50+** Vulnerability Samples
     - **<2s** Scan Latency
     - **0** False Negatives on benchmark
     - **200** commits/min Burst Throughput
     - **~40%** Faster Remediation (MTTR)
   - Mandatory controlled environment evaluation footnote.

7. **TESTING PIPELINE**
   - 4-phase horizontal automated stepper gating each phase (*Unit Tests -> Integration Tests -> Security Benchmark -> UAT Review*).

8. **LIMITATIONS & FUTURE WORK**
   - Transparent engineering boundaries: large diff parsing (>10K lines), manual hardware rule curation, ~8% novel framework false positives, and upcoming peer-reviewed security conference paper submission.

9. **TEAM & FOOTER**
   - Cyber-195 research roster: Anju Sri Syamala, Bharati, Sanjana, Gnapika (KL University).
