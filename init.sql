-- Default admin user for Docker environment
-- Password: Admin@2026  (BCrypt hash)
-- This only runs on first DB creation (docker-entrypoint-initdb.d)
INSERT INTO app_user (full_name, email, password, role, status)
SELECT 'System Admin', 'admin@rbts.rw',
       '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LnXWgUupDMm',
       'admin', 'Active'
WHERE NOT EXISTS (SELECT 1 FROM app_user WHERE email = 'admin@rbts.rw');
