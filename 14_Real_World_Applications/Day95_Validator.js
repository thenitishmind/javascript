// ==========================================
// DAY 95: VALIDATOR SYSTEM
// ==========================================

// Project: Form Validator
class Validator {
    constructor() {
        this.rules = new Map();
    }
    
    addRule(field, rule, message) {
        if (!this.rules.has(field)) {
            this.rules.set(field, []);
        }
        this.rules.get(field).push({ rule, message });
    }
    
    validate(data) {
        const errors = {};
        
        for (let [field, rules] of this.rules) {
            const value = data[field];
            
            for (let { rule, message } of rules) {
                if (!rule(value)) {
                    if (!errors[field]) {
                        errors[field] = [];
                    }
                    errors[field].push(message);
                }
            }
        }
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }
}

// Common validation rules
const rules = {
    required: (value) => value !== undefined && value !== null && value !== '',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    minLength: (min) => (value) => value && value.length >= min,
    maxLength: (max) => (value) => value && value.length <= max,
    number: (value) => !isNaN(value) && !isNaN(parseFloat(value)),
    positive: (value) => parseFloat(value) > 0
};

console.log("Day 95 - Validator System");
