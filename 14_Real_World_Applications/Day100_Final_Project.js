// ==========================================
// DAY 100: FINAL PROJECT - COMPREHENSIVE SYSTEM
// ==========================================

// Project: Complete E-Commerce System
class ECommerceSystem {
    constructor() {
        this.products = new Map();
        this.users = new Map();
        this.orders = [];
        this.cart = new Map();
        this.inventory = new Map();
    }
    
    // Product Management
    addProduct(productId, name, price, stock) {
        this.products.set(productId, { name, price });
        this.inventory.set(productId, stock);
    }
    
    updateStock(productId, quantity) {
        const current = this.inventory.get(productId) || 0;
        this.inventory.set(productId, current + quantity);
    }
    
    // User Management
    registerUser(userId, name, email) {
        this.users.set(userId, { name, email, cart: [] });
    }
    
    // Shopping Cart
    addToCart(userId, productId, quantity) {
        const stock = this.inventory.get(productId) || 0;
        if (stock < quantity) {
            throw new Error('Insufficient stock');
        }
        
        if (!this.cart.has(userId)) {
            this.cart.set(userId, new Map());
        }
        
        const userCart = this.cart.get(userId);
        userCart.set(productId, (userCart.get(productId) || 0) + quantity);
    }
    
    // Order Processing
    placeOrder(userId) {
        const userCart = this.cart.get(userId);
        if (!userCart || userCart.size === 0) {
            throw new Error('Cart is empty');
        }
        
        const order = {
            orderId: `ORD-${Date.now()}`,
            userId,
            items: [],
            total: 0,
            status: 'PENDING',
            createdAt: Date.now()
        };
        
        for (let [productId, quantity] of userCart) {
            const product = this.products.get(productId);
            const stock = this.inventory.get(productId);
            
            if (stock < quantity) {
                throw new Error(`Insufficient stock for ${product.name}`);
            }
            
            order.items.push({ productId, name: product.name, quantity, price: product.price });
            order.total += product.price * quantity;
            this.inventory.set(productId, stock - quantity);
        }
        
        this.orders.push(order);
        this.cart.delete(userId);
        
        return order;
    }
    
    // Analytics
    getTopProducts(limit = 10) {
        const productSales = new Map();
        
        for (let order of this.orders) {
            if (order.status === 'COMPLETED') {
                for (let item of order.items) {
                    productSales.set(item.productId, 
                        (productSales.get(item.productId) || 0) + item.quantity);
                }
            }
        }
        
        return Array.from(productSales.entries())
                   .sort((a, b) => b[1] - a[1])
                   .slice(0, limit)
                   .map(([productId, sales]) => ({
                       productId,
                       name: this.products.get(productId).name,
                       sales
                   }));
    }
    
    getRevenue(startDate, endDate) {
        return this.orders
            .filter(order => {
                const orderDate = order.createdAt;
                return order.status === 'COMPLETED' &&
                       orderDate >= startDate &&
                       orderDate <= endDate;
            })
            .reduce((total, order) => total + order.total, 0);
    }
}

// Usage Example
console.log("Day 100 - Final Comprehensive Project: E-Commerce System");
console.log("This system integrates:");
console.log("- Product & Inventory Management");
console.log("- User Management");
console.log("- Shopping Cart");
console.log("- Order Processing");
console.log("- Analytics & Reporting");
console.log("\nCongratulations on completing 100 days of DSA!");

