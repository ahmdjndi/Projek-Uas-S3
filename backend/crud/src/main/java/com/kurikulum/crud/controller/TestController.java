package com.kurikulum.crud.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class TestController {

    @GetMapping("/test")
    public String test() {
        return "✅ Spring Boot API is working! Angular port: 63925";
    }

    @GetMapping("/hello/{name}")
    public String hello(@PathVariable String name) {
        return "Hello " + name + " from Spring Boot!";
    }

    @GetMapping("/status")
    public String status() {
        return "{\"status\":\"OK\",\"message\":\"API Ready\"}";
    }
}