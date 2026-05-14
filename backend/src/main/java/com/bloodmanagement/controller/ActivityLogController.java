package com.bloodmanagement.controller;

import com.bloodmanagement.model.ActivityLog;
import com.bloodmanagement.service.ActivityLogService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/activity-logs")
public class ActivityLogController {

    private final ActivityLogService service;

    public ActivityLogController(ActivityLogService service) {
        this.service = service;
    }

    @GetMapping
    public List<ActivityLog> list() {
        return service.list();
    }

    // Frontend calls this on login/logout to record the event
    @PostMapping
    public ResponseEntity<ActivityLog> record(@RequestBody Map<String, String> body) {
        ActivityLog log = service.record(
            body.get("userEmail"),
            body.get("action"),
            body.get("description")
        );
        return ResponseEntity.status(201).body(log);
    }
}
