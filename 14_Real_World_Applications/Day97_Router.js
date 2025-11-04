// ==========================================
// DAY 97: ROUTER SYSTEM
// ==========================================

// Project: Simple Router Implementation
class Router {
    constructor() {
        this.routes = new Map();
        this.middleware = [];
    }
    
    addRoute(method, path, handler) {
        const key = `${method}:${path}`;
        this.routes.set(key, handler);
    }
    
    get(path, handler) {
        this.addRoute('GET', path, handler);
    }
    
    post(path, handler) {
        this.addRoute('POST', path, handler);
    }
    
    use(middleware) {
        this.middleware.push(middleware);
    }
    
    async handleRequest(method, path, request) {
        // Execute middleware
        for (let mw of this.middleware) {
            request = await mw(request);
        }
        
        // Find route
        const key = `${method}:${path}`;
        const handler = this.routes.get(key);
        
        if (handler) {
            return await handler(request);
        }
        
        // Try pattern matching
        for (let [routeKey, handler] of this.routes) {
            const [routeMethod, routePath] = routeKey.split(':');
            if (routeMethod === method && this.matchPath(routePath, path)) {
                const params = this.extractParams(routePath, path);
                return await handler({ ...request, params });
            }
        }
        
        return { status: 404, message: 'Not Found' };
    }
    
    matchPath(route, path) {
        const routeParts = route.split('/');
        const pathParts = path.split('/');
        
        if (routeParts.length !== pathParts.length) return false;
        
        for (let i = 0; i < routeParts.length; i++) {
            if (routeParts[i] !== pathParts[i] && !routeParts[i].startsWith(':')) {
                return false;
            }
        }
        
        return true;
    }
    
    extractParams(route, path) {
        const params = {};
        const routeParts = route.split('/');
        const pathParts = path.split('/');
        
        for (let i = 0; i < routeParts.length; i++) {
            if (routeParts[i].startsWith(':')) {
                const paramName = routeParts[i].substring(1);
                params[paramName] = pathParts[i];
            }
        }
        
        return params;
    }
}

console.log("Day 97 - Router System");
