// ==========================================
// DAY 58: LOG AGGREGATOR - REAL WORLD PROJECT
// ==========================================

// Project: Design Log Aggregation System
class LogAggregator {
    constructor(machines, services) {
        this.machines = machines;
        this.services = services;
        this.logs = [];
    }
    
    pushLog(logId, machineId, serviceId, message) {
        this.logs.push({ logId, machineId, serviceId, message, timestamp: Date.now() });
    }
    
    getLogsFromMachine(machineId) {
        return this.logs.filter(log => log.machineId === machineId)
                       .map(log => log.logId);
    }
    
    getLogsOfService(serviceId) {
        return this.logs.filter(log => log.serviceId === serviceId)
                       .map(log => log.logId);
    }
    
    search(serviceId, searchString) {
        return this.logs
            .filter(log => log.serviceId === serviceId && 
                          log.message.includes(searchString))
            .map(log => log.message);
    }
}

console.log("Day 58 - Log Aggregator");
