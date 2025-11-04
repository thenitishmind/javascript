// ==========================================
// DAY 93: LOGGER SYSTEM
// ==========================================

// Project: Multi-Level Logger
class Logger {
    constructor() {
        this.logs = [];
        this.levels = {
            DEBUG: 0,
            INFO: 1,
            WARN: 2,
            ERROR: 3
        };
        this.currentLevel = this.levels.INFO;
    }
    
    setLevel(level) {
        this.currentLevel = this.levels[level];
    }
    
    log(level, message) {
        if (this.levels[level] >= this.currentLevel) {
            const logEntry = {
                level,
                message,
                timestamp: new Date().toISOString()
            };
            this.logs.push(logEntry);
            console.log(`[${level}] ${logEntry.timestamp}: ${message}`);
        }
    }
    
    debug(message) {
        this.log('DEBUG', message);
    }
    
    info(message) {
        this.log('INFO', message);
    }
    
    warn(message) {
        this.log('WARN', message);
    }
    
    error(message) {
        this.log('ERROR', message);
    }
    
    getLogs(level = null) {
        if (level) {
            return this.logs.filter(log => log.level === level);
        }
        return this.logs;
    }
}

console.log("Day 93 - Logger System");
