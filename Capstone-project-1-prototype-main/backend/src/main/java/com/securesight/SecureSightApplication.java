package com.securesight;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;

/**
 * SecureSight – AI-Powered Security Code Analysis Platform
 * Spring Boot Core Microservices Gateway & Orchestrator
 */
@SpringBootApplication
@EnableMongoRepositories(basePackages = "com.securesight.repository")
public class SecureSightApplication {

    public static void main(String[] args) {
        SpringApplication.run(SecureSightApplication.class, args);
        System.out.println(">>> SecureSight Spring Boot Core running on port 8080 <<<");
    }
}
