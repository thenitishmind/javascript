// ==========================================
// DAY 90: LOAD BALANCER
// ==========================================

// Project: Round Robin Load Balancer
class LoadBalancer {
    constructor(servers) {
        this.servers = servers;
        this.currentIndex = 0;
    }
    
    getServer() {
        const server = this.servers[this.currentIndex];
        this.currentIndex = (this.currentIndex + 1) % this.servers.length;
        return server;
    }
}

// Project: Least Connections Load Balancer
class LeastConnectionsBalancer {
    constructor(servers) {
        this.servers = servers.map(server => ({
            server,
            connections: 0
        }));
    }
    
    getServer() {
        let minConnections = Infinity;
        let selected = null;
        
        for (let item of this.servers) {
            if (item.connections < minConnections) {
                minConnections = item.connections;
                selected = item;
            }
        }
        
        if (selected) {
            selected.connections++;
        }
        
        return selected ? selected.server : null;
    }
    
    release(server) {
        const item = this.servers.find(s => s.server === server);
        if (item && item.connections > 0) {
            item.connections--;
        }
    }
}

console.log("Day 90 - Load Balancer");
