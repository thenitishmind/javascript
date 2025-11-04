// ==========================================
// DAY 62: LEADERBOARD SYSTEM
// ==========================================

// Project: Game Leaderboard
class Leaderboard {
    constructor() {
        this.scores = new Map();
    }
    
    addScore(playerId, score) {
        this.scores.set(playerId, (this.scores.get(playerId) || 0) + score);
    }
    
    top(k) {
        return Array.from(this.scores.entries())
                   .sort((a, b) => b[1] - a[1])
                   .slice(0, k)
                   .map(([id]) => id);
    }
    
    reset(playerId) {
        this.scores.delete(playerId);
    }
}

console.log("Day 62 - Leaderboard System");
