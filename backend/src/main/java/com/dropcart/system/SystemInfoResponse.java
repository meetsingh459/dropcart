package com.dropcart.system;

import java.time.Instant;

record SystemInfoResponse(String name, String version, String environment, Instant serverTime) {

}
