// ==========================================
// DAY 91: WEBSOCKET SIMULATION
// ==========================================

// Project: WebSocket-like Message System
class MessageSystem {
    constructor() {
        this.clients = new Map();
        this.rooms = new Map();
    }
    
    connect(clientId) {
        this.clients.set(clientId, {
            id: clientId,
            rooms: new Set(),
            messages: []
        });
    }
    
    disconnect(clientId) {
        const client = this.clients.get(clientId);
        if (client) {
            for (let room of client.rooms) {
                this.leaveRoom(clientId, room);
            }
            this.clients.delete(clientId);
        }
    }
    
    joinRoom(clientId, roomId) {
        const client = this.clients.get(clientId);
        if (client) {
            client.rooms.add(roomId);
            if (!this.rooms.has(roomId)) {
                this.rooms.set(roomId, new Set());
            }
            this.rooms.get(roomId).add(clientId);
        }
    }
    
    leaveRoom(clientId, roomId) {
        const client = this.clients.get(clientId);
        if (client) {
            client.rooms.delete(roomId);
            if (this.rooms.has(roomId)) {
                this.rooms.get(roomId).delete(clientId);
            }
        }
    }
    
    broadcast(roomId, message, senderId) {
        if (this.rooms.has(roomId)) {
            for (let clientId of this.rooms.get(roomId)) {
                if (clientId !== senderId) {
                    const client = this.clients.get(clientId);
                    if (client) {
                        client.messages.push({ roomId, message, senderId });
                    }
                }
            }
        }
    }
}

console.log("Day 91 - WebSocket Simulation");
