// ==========================================
// DAY 99: TESTING FRAMEWORK
// ==========================================

// Project: Simple Testing Framework
class TestFramework {
    constructor() {
        this.tests = [];
        this.beforeEach = null;
        this.afterEach = null;
    }
    
    test(name, fn) {
        this.tests.push({ name, fn });
    }
    
    beforeEach(fn) {
        this.beforeEach = fn;
    }
    
    afterEach(fn) {
        this.afterEach = fn;
    }
    
    expect(actual) {
        return {
            toBe: (expected) => {
                if (actual !== expected) {
                    throw new Error(`Expected ${expected}, got ${actual}`);
                }
            },
            toEqual: (expected) => {
                if (JSON.stringify(actual) !== JSON.stringify(expected)) {
                    throw new Error(`Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
                }
            },
            toBeTruthy: () => {
                if (!actual) {
                    throw new Error(`Expected truthy value, got ${actual}`);
                }
            }
        };
    }
    
    async run() {
        const results = { passed: 0, failed: 0, errors: [] };
        
        for (let test of this.tests) {
            try {
                if (this.beforeEach) await this.beforeEach();
                await test.fn();
                if (this.afterEach) await this.afterEach();
                results.passed++;
                console.log(`✓ ${test.name}`);
            } catch (error) {
                results.failed++;
                results.errors.push({ test: test.name, error: error.message });
                console.log(`✗ ${test.name}: ${error.message}`);
            }
        }
        
        console.log(`\nResults: ${results.passed} passed, ${results.failed} failed`);
        return results;
    }
}

console.log("Day 99 - Testing Framework");
