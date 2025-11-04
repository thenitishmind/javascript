// ==========================================
// DAY 55: EXPRESSION CALCULATOR
// ==========================================

// Project: Basic Calculator
function calculate(s) {
    const stack = [];
    let sign = 1;
    let result = 0;
    let num = 0;
    
    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        
        if (char >= '0' && char <= '9') {
            num = num * 10 + parseInt(char);
        } else if (char === '+') {
            result += sign * num;
            num = 0;
            sign = 1;
        } else if (char === '-') {
            result += sign * num;
            num = 0;
            sign = -1;
        } else if (char === '(') {
            stack.push(result);
            stack.push(sign);
            result = 0;
            sign = 1;
        } else if (char === ')') {
            result += sign * num;
            num = 0;
            result *= stack.pop();
            result += stack.pop();
        }
    }
    
    return result + sign * num;
}

// Project: Basic Calculator II (with */)
function calculateII(s) {
    const stack = [];
    let num = 0;
    let operator = '+';
    
    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        
        if (char >= '0' && char <= '9') {
            num = num * 10 + parseInt(char);
        }
        
        if ((char < '0' || char === ' ') && i < s.length - 1) {
            if (operator === '+') {
                stack.push(num);
            } else if (operator === '-') {
                stack.push(-num);
            } else if (operator === '*') {
                stack.push(stack.pop() * num);
            } else if (operator === '/') {
                stack.push(Math.floor(stack.pop() / num));
            }
            
            operator = char;
            num = 0;
        }
    }
    
    return stack.reduce((a, b) => a + b, 0) + (operator === '*' ? stack.pop() * num : operator === '/' ? Math.floor(stack.pop() / num) : num);
}

console.log("Day 55 - Expression Calculator");
