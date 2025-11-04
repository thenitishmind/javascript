// ==========================================
// DAY 83: OBSERVER PATTERN
// ==========================================

// Project: Observer Pattern Implementation
class Subject {
    constructor() {
        this.observers = [];
    }
    
    subscribe(observer) {
        this.observers.push(observer);
    }
    
    unsubscribe(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
    }
    
    notify(data) {
        for (let observer of this.observers) {
            observer.update(data);
        }
    }
}

class Observer {
    constructor(name) {
        this.name = name;
    }
    
    update(data) {
        console.log(`${this.name} received:`, data);
    }
}

// Project: Stock Market Observer
class StockMarket extends Subject {
    constructor() {
        super();
        this.price = 0;
    }
    
    setPrice(price) {
        this.price = price;
        this.notify({ price, timestamp: Date.now() });
    }
}

console.log("Day 83 - Observer Pattern");
