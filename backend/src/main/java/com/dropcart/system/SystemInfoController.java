package com.dropcart.system;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Clock;
import java.time.Instant;

@RestController
@RequestMapping("/api/v1/system")
class SystemInfoController {

    private final SystemInfoProperties properties;
    private final Clock clock;

    SystemInfoController(SystemInfoProperties properties, Clock clock) {
        this.properties = properties;
        this.clock = clock;
    }

    @GetMapping("/info")
    SystemInfoResponse get() {
        return new SystemInfoResponse(properties.name(), properties.version(), properties.environment(), Instant.now(clock));
    }
}
