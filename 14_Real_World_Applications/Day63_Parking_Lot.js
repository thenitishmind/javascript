// ==========================================
// DAY 63: PARKING LOT SYSTEM
// ==========================================

// Project: Parking Lot Design
class ParkingLot {
    constructor(small, medium, big) {
        this.spaces = { small, medium, big };
        this.parked = new Map();
    }
    
    addCar(carType) {
        const sizeMap = { 1: 'small', 2: 'medium', 3: 'big' };
        const size = sizeMap[carType];
        
        if (this.spaces[size] > 0) {
            this.spaces[size]--;
            this.parked.set(Date.now(), carType);
            return true;
        }
        return false;
    }
    
    removeCar() {
        if (this.parked.size === 0) return false;
        
        const firstKey = this.parked.keys().next().value;
        const carType = this.parked.get(firstKey);
        const sizeMap = { 1: 'small', 2: 'medium', 3: 'big' };
        this.spaces[sizeMap[carType]]++;
        this.parked.delete(firstKey);
        return true;
    }
}

console.log("Day 63 - Parking Lot System");
