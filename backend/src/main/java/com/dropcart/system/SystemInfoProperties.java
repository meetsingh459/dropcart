package com.dropcart.system;

import jakarta.validation.constraints.NotBlank;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@Validated
@ConfigurationProperties("dropcart.system")
public record SystemInfoProperties(
        @NotBlank String name,
        @NotBlank String version,
        @NotBlank String environment
) {

}
