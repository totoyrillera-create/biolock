// ============================================
// BioLock — Frontend-only mock data
// No backend: everything lives in localStorage,
// seeded from these defaults on first run.
// ============================================

const DEFAULT_USERS = [
    { id: 1, name: "Juan Dela Cruz", email: "juan@example.com", contact: "09171234567", fingerprintId: "FP-01", role: "Student", status: "Active" },
    { id: 2, name: "Maria Santos", email: "maria@example.com", contact: "09179876543", fingerprintId: "FP-02", role: "Employee", status: "Active" },
    { id: 3, name: "John Cruz", email: "john@example.com", contact: "09181112222", fingerprintId: "FP-03", role: "Admin", status: "Active" },
    { id: 4, name: "Ana Reyes", email: "ana@example.com", contact: "09183334444", fingerprintId: "FP-04", role: "Student", status: "Inactive" },
];

function minutesAgo(mins) {
    return new Date(Date.now() - mins * 60000).toISOString();
}

const DEFAULT_LOGS = [
    { id: 1, userId: 1, userName: "Juan Dela Cruz", fingerprintId: "FP-01", result: "Granted", door: "Opened", voice: "Access Granted", location: "Main Entrance", remarks: "", time: minutesAgo(3) },
    { id: 2, userId: null, userName: null, fingerprintId: null, result: "Denied", door: "Closed", voice: "Access Denied", location: "Main Entrance", remarks: "Unrecognized fingerprint", time: minutesAgo(6) },
    { id: 3, userId: 2, userName: "Maria Santos", fingerprintId: "FP-02", result: "Granted", door: "Opened", voice: "Access Granted", location: "Main Entrance", remarks: "", time: minutesAgo(10) },
    { id: 4, userId: null, userName: null, fingerprintId: null, result: "Denied", door: "Closed", voice: "Access Denied", location: "Main Entrance", remarks: "Unrecognized fingerprint", time: minutesAgo(25) },
    { id: 5, userId: 3, userName: "John Cruz", fingerprintId: "FP-03", result: "Granted", door: "Opened", voice: "Access Granted", location: "Main Entrance", remarks: "", time: minutesAgo(40) },
];

const DEFAULT_DOOR_STATUS = "LOCKED";

const DEFAULT_ADMIN = { username: "admin", password: "admin123", fullName: "System Administrator" };

// ---------- localStorage helpers ----------
const STORE_KEYS = {
    users: "biolock_users",
    logs: "biolock_logs",
    door: "biolock_door",
    session: "biolock_session",
};

function seedIfEmpty() {
    if (!localStorage.getItem(STORE_KEYS.users)) {
        localStorage.setItem(STORE_KEYS.users, JSON.stringify(DEFAULT_USERS));
    }
    if (!localStorage.getItem(STORE_KEYS.logs)) {
        localStorage.setItem(STORE_KEYS.logs, JSON.stringify(DEFAULT_LOGS));
    }
    if (!localStorage.getItem(STORE_KEYS.door)) {
        localStorage.setItem(STORE_KEYS.door, DEFAULT_DOOR_STATUS);
    }
}

function getUsers() {
    return JSON.parse(localStorage.getItem(STORE_KEYS.users) || "[]");
}
function saveUsers(users) {
    localStorage.setItem(STORE_KEYS.users, JSON.stringify(users));
}
function getLogs() {
    return JSON.parse(localStorage.getItem(STORE_KEYS.logs) || "[]");
}
function saveLogs(logs) {
    localStorage.setItem(STORE_KEYS.logs, JSON.stringify(logs));
}
function getDoorStatus() {
    return localStorage.getItem(STORE_KEYS.door) || "LOCKED";
}
function setDoorStatus(status) {
    localStorage.setItem(STORE_KEYS.door, status);
}

function isLoggedIn() {
    return sessionStorage.getItem(STORE_KEYS.session) === "1";
}
function requireLogin() {
    if (!isLoggedIn()) {
        window.location.href = "login.html";
    }
}
function logout() {
    sessionStorage.removeItem(STORE_KEYS.session);
    window.location.href = "login.html";
}

seedIfEmpty();