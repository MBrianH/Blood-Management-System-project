package com.bloodmanagement;

import com.bloodmanagement.model.AppUser;
import com.bloodmanagement.repository.AppUserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final AppUserRepository userRepo;
    private final PasswordEncoder encoder;

    public DataSeeder(AppUserRepository userRepo, PasswordEncoder encoder) {
        this.userRepo = userRepo;
        this.encoder = encoder;
    }

    @Override
    public void run(String... args) {
        // Seed default admin — password: Admin@2026
        if (!userRepo.existsByEmail("admin@rbts.rw")) {
            AppUser admin = new AppUser();
            admin.setFullName("System Admin");
            admin.setEmail("admin@rbts.rw");
            admin.setPassword(encoder.encode("Admin@2026"));
            admin.setRole("admin");
            admin.setStatus("Active");
            userRepo.save(admin);
            System.out.println(">>> Default admin seeded: admin@rbts.rw / Admin@2026");
        }
    }
}
