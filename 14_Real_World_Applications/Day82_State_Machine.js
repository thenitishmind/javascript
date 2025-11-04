// ==========================================
// DAY 82: STATE MACHINE
// ==========================================

// Project: Finite State Machine
class StateMachine {
    constructor(initialState) {
        this.state = initialState;
        this.transitions = new Map();
        this.callbacks = new Map();
    }
    
    addTransition(from, to, condition) {
        if (!this.transitions.has(from)) {
            this.transitions.set(from, []);
        }
        this.transitions.get(from).push({ to, condition });
    }
    
    onStateChange(state, callback) {
        if (!this.callbacks.has(state)) {
            this.callbacks.set(state, []);
        }
        this.callbacks.get(state).push(callback);
    }
    
    transition(event) {
        const transitions = this.transitions.get(this.state) || [];
        for (let { to, condition } of transitions) {
            if (condition(event)) {
                const oldState = this.state;
                this.state = to;
                
                if (this.callbacks.has(to)) {
                    for (let callback of this.callbacks.get(to)) {
                        callback(oldState, to, event);
                    }
                }
                return true;
            }
        }
        return false;
    }
    
    getState() {
        return this.state;
    }
}

console.log("Day 82 - State Machine");
