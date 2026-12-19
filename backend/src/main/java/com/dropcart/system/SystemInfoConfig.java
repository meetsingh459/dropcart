package com.dropcart.system;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Configuration;

@Configuration
@EnableConfigurationProperties(SystemInfoProperties.class)
class SystemInfoConfig {

}
