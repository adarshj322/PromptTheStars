package com.promptthestars.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/test")
public class TestController {

    @GetMapping("/connection")
    public Map<String, Object> testConnection() {
        return Map.of(
            "status", "UP",
            "message", "Spring Boot is running, PostgreSQL configured, and MCP configured via application.yml"
        );
    }
}
