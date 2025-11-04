// ==========================================
// DAY 69: API GATEWAY PATTERN
// ==========================================

// Project: Simple API Gateway
class APIGateway {
    constructor() {
        this.routes = new Map();
        this.middleware = [];
    }
    
    addRoute(path, handler) {
        this.routes.set(path, handler);
    }
    
    addMiddleware(middleware) {
        this.middleware.push(middleware);
    }
    
    async handleRequest(path, request) {
        // Execute middleware
        for (let mw of this.middleware) {
            request = await mw(request);
        }
        
        // Route request
        const handler = this.routes.get(path);
        if (handler) {
            return await handler(request);
        }
        
        return { status: 404, message: 'Not Found' };
    }
}

console.log("Day 69 - API Gateway Pattern");
