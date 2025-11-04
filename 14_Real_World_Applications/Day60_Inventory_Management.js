// ==========================================
// DAY 60: INVENTORY MANAGEMENT SYSTEM
// ==========================================

// Project: Product Inventory System
class InventoryManager {
    constructor() {
        this.inventory = new Map();
        this.sales = [];
    }
    
    addProduct(productId, quantity) {
        this.inventory.set(productId, (this.inventory.get(productId) || 0) + quantity);
    }
    
    sellProduct(productId, quantity) {
        const current = this.inventory.get(productId) || 0;
        if (current >= quantity) {
            this.inventory.set(productId, current - quantity);
            this.sales.push({ productId, quantity, timestamp: Date.now() });
            return true;
        }
        return false;
    }
    
    getStock(productId) {
        return this.inventory.get(productId) || 0;
    }
    
    getSalesReport() {
        const report = new Map();
        for (let sale of this.sales) {
            report.set(sale.productId, (report.get(sale.productId) || 0) + sale.quantity);
        }
        return report;
    }
}

console.log("Day 60 - Inventory Management");
