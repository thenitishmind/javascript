// ==========================================
// DAY 7: STACK DSA PROGRAMS
// ==========================================

// Program 1: Stack Implementation using Array
class Stack {
    constructor() {
        this.items = [];
    }
    
    // Push element
    push(element) {
        this.items.push(element);
    }
    
    // Pop element
    pop() {
        if (this.isEmpty()) return null;
        return this.items.pop();
    }
    
    // Peek top element
    peek() {
        if (this.isEmpty()) return null;
        return this.items[this.items.length - 1];
    }
    
    // Check if empty
    isEmpty() {
        return this.items.length === 0;
    }
    
    // Get size
    size() {
        return this.items.length;
    }
    
    // Display stack
    display() {
        return [...this.items];
    }
}

// Program 2: Balanced Parentheses Checker
function isBalancedParentheses(str) {
    const stack = [];
    const pairs = {
        '(': ')',
        '{': '}',
        '[': ']'
    };
    
    for (let char of str) {
        if (pairs[char]) {
            stack.push(char);
        } else if (Object.values(pairs).includes(char)) {
            if (stack.length === 0 || pairs[stack.pop()] !== char) {
                return false;
            }
        }
    }
    return stack.length === 0;
}

// Program 3: Infix to Postfix Conversion
function infixToPostfix(infix) {
    const precedence = {
        '+': 1, '-': 1,
        '*': 2, '/': 2,
        '^': 3
    };
    
    const stack = [];
    let result = '';
    
    for (let char of infix) {
        if (/[a-zA-Z0-9]/.test(char)) {
            result += char;
        } else if (char === '(') {
            stack.push(char);
        } else if (char === ')') {
            while (stack.length > 0 && stack[stack.length - 1] !== '(') {
                result += stack.pop();
            }
            stack.pop();
        } else {
            while (stack.length > 0 && 
                   precedence[stack[stack.length - 1]] >= precedence[char]) {
                result += stack.pop();
            }
            stack.push(char);
        }
    }
    
    while (stack.length > 0) {
        result += stack.pop();
    }
    
    return result;
}

// Program 4: Evaluate Postfix Expression
function evaluatePostfix(postfix) {
    const stack = [];
    
    for (let char of postfix) {
        if (/\d/.test(char)) {
            stack.push(parseInt(char));
        } else {
            const b = stack.pop();
            const a = stack.pop();
            switch (char) {
                case '+': stack.push(a + b); break;
                case '-': stack.push(a - b); break;
                case '*': stack.push(a * b); break;
                case '/': stack.push(Math.floor(a / b)); break;
            }
        }
    }
    return stack.pop();
}

// Program 5: Reverse String using Stack
function reverseStringStack(str) {
    const stack = [];
    for (let char of str) {
        stack.push(char);
    }
    let reversed = '';
    while (stack.length > 0) {
        reversed += stack.pop();
    }
    return reversed;
}

// Program 6: Next Greater Element
function nextGreaterElement(arr) {
    const result = new Array(arr.length).fill(-1);
    const stack = [];
    
    for (let i = 0; i < arr.length; i++) {
        while (stack.length > 0 && arr[stack[stack.length - 1]] < arr[i]) {
            result[stack.pop()] = arr[i];
        }
        stack.push(i);
    }
    return result;
}

// Program 7: Stock Span Problem
function stockSpan(prices) {
    const span = new Array(prices.length).fill(1);
    const stack = [];
    
    for (let i = 0; i < prices.length; i++) {
        while (stack.length > 0 && prices[stack[stack.length - 1]] <= prices[i]) {
            stack.pop();
        }
        span[i] = stack.length === 0 ? i + 1 : i - stack[stack.length - 1];
        stack.push(i);
    }
    return span;
}

// Program 8: Largest Rectangle in Histogram
function largestRectangleArea(heights) {
    const stack = [];
    let maxArea = 0;
    
    for (let i = 0; i < heights.length; i++) {
        while (stack.length > 0 && heights[stack[stack.length - 1]] > heights[i]) {
            const height = heights[stack.pop()];
            const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
            maxArea = Math.max(maxArea, height * width);
        }
        stack.push(i);
    }
    
    while (stack.length > 0) {
        const height = heights[stack.pop()];
        const width = stack.length === 0 ? heights.length : heights.length - stack[stack.length - 1] - 1;
        maxArea = Math.max(maxArea, height * width);
    }
    
    return maxArea;
}

// Program 9: Min Stack (Stack with O(1) min operation)
class MinStack {
    constructor() {
        this.stack = [];
        this.minStack = [];
    }
    
    push(val) {
        this.stack.push(val);
        if (this.minStack.length === 0 || val <= this.minStack[this.minStack.length - 1]) {
            this.minStack.push(val);
        }
    }
    
    pop() {
        const val = this.stack.pop();
        if (val === this.minStack[this.minStack.length - 1]) {
            this.minStack.pop();
        }
        return val;
    }
    
    top() {
        return this.stack[this.stack.length - 1];
    }
    
    getMin() {
        return this.minStack[this.minStack.length - 1];
    }
}

// Program 10: Valid Stack Operations Sequence
function isValidStackSequence(pushed, popped) {
    const stack = [];
    let j = 0;
    
    for (let num of pushed) {
        stack.push(num);
        while (stack.length > 0 && stack[stack.length - 1] === popped[j]) {
            stack.pop();
            j++;
        }
    }
    
    return stack.length === 0;
}

// Test cases
console.log("Day 7 - Stack Programs:");
const stack = new Stack();
stack.push(1); stack.push(2); stack.push(3);
console.log("Stack:", stack.display());
console.log("Pop:", stack.pop());
console.log("Peek:", stack.peek());
console.log("Balanced:", isBalancedParentheses("({[]})"));
console.log("Infix to Postfix:", infixToPostfix("a+b*c"));
console.log("Evaluate Postfix:", evaluatePostfix("231*+9-"));
console.log("Reverse String:", reverseStringStack("hello"));
console.log("Next Greater:", nextGreaterElement([4, 5, 2, 25]));
console.log("Stock Span:", stockSpan([100, 80, 60, 70, 60, 75, 85]));
console.log("Largest Rectangle:", largestRectangleArea([2, 1, 5, 6, 2, 3]));

const minStack = new MinStack();
minStack.push(-2); minStack.push(0); minStack.push(-3);
console.log("Min Stack Min:", minStack.getMin());
console.log("Valid Sequence:", isValidStackSequence([1, 2, 3, 4, 5], [4, 5, 3, 2, 1]));
