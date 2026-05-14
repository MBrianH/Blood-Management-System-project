package com.bloodmanagement.service;

import com.bloodmanagement.model.ActivityLog;
import com.bloodmanagement.repository.ActivityLogRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ActivityLogService {

    private final ActivityLogRepository repo;

    public ActivityLogService(ActivityLogRepository repo) {
        this.repo = repo;
    }

    public List<ActivityLog> list() {
        return repo.findAllByOrderByTimestampDesc();
    }

    public ActivityLog record(String userEmail, String action, String description) {
        ActivityLog log = new ActivityLog();
        log.setUserEmail(userEmail);
        log.setAction(action);
        log.setDescription(description);
        return repo.save(log);
    }
}
