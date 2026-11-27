# SecureSight Spring Boot Backend Services

This directory contains the production Spring Boot microservices implementation for the **SecureSight** platform.

## 🏛️ Architecture Modules

1. **Spring Boot Core (`com.securesight.service.ScanOrchestratorService`)**
   - Handles VCS webhook ingestion (`/api/v1/webhooks/github`).
   - Validates cryptographic HMAC-SHA256 signatures.
   - Coordinates AST analysis, AI agent triage, and MongoDB logging.

2. **Static Analysis Engine (`com.securesight.engine.AstAnalysisEngine`)**
   - Uses `JavaParser` to build Abstract Syntax Trees (AST).
   - Traverses method declarations and conditional branches to detect `LEGACY_DEVICE_PROTECTION_BYPASS` patterns.

3. **AI Security Agent (`com.securesight.agent.AiSecurityAgent`)**
   - Performs semantic risk scoring (0-100).
   - Formulates plain-language vulnerability assessments.
   - Generates contextual remediation code patches.

4. **MongoDB State Store (`com.securesight.repository.*`)**
   - Persists telemetry audit trails in `telemetry_logs`.
   - Persists triage reports in `findings`.

## 🚀 How to Run the Backend

### Prerequisites
- Java 17 or Java 21
- Maven 3.8+
- MongoDB (running on `localhost:27017` or configured via `application.properties`)

### Commands
```bash
# Navigate to the backend directory
cd backend

# Build with Maven
mvn clean package -DskipTests

# Run the Spring Boot Application
mvn spring-boot:run
```

The backend server starts on **`http://localhost:8080`**.
