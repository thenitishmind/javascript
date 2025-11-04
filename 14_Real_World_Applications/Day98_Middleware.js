// ==========================================
// DAY 98: MIDDLEWARE SYSTEM
// ==========================================

// Project: Middleware Chain
class MiddlewareChain {
    constructor() {
        this.middlewares = [];
    }
    
    use(middleware) {
        this.middlewares.push(middleware);
        return this;
    }
    
    async execute(context) {
        let index = 0;
        
        const next = async () => {
            if (index < this.middlewares.length) {
                const middleware = this.middlewares[index++];
                await middleware(context, next);
            }
        };
        
        await next();
        return context;
    }
}

// Common middleware
const middleware = {
    logger: async (ctx, next) => {
        console.log(`[${new Date().toISOString()}] ${ctx.method} ${ctx.path}`);
        await next();
    },
    
    auth: async (ctx, next) => {
        if (!ctx.headers.authorization) {
            ctx.status = 401;
            return;
        }
        await next();
    },
    
    cors: async (ctx, next) => {
        ctx.headers['Access-Control-Allow-Origin'] = '*';
        await next();
    }
};

console.log("Day 98 - Middleware System");
