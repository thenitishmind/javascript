// ==========================================
// DAY 59: STOCK TRADING SYSTEM
// ==========================================

// Project: Stock Trading with Transaction Fee
function maxProfitWithFee(prices, fee) {
    let hold = -prices[0];
    let sold = 0;
    
    for (let i = 1; i < prices.length; i++) {
        const newHold = Math.max(hold, sold - prices[i]);
        const newSold = Math.max(sold, hold + prices[i] - fee);
        hold = newHold;
        sold = newSold;
    }
    
    return sold;
}

// Project: Best Time to Buy/Sell with Cooldown
function maxProfitWithCooldown(prices) {
    let sold = 0;
    let hold = -prices[0];
    let rest = 0;
    
    for (let i = 1; i < prices.length; i++) {
        const prevSold = sold;
        sold = hold + prices[i];
        hold = Math.max(hold, rest - prices[i]);
        rest = Math.max(rest, prevSold);
    }
    
    return Math.max(sold, rest);
}

console.log("Day 59 - Stock Trading System");
