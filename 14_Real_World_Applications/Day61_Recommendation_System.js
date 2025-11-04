// ==========================================
// DAY 61: RECOMMENDATION SYSTEM
// ==========================================

// Project: Content-Based Recommendation
class RecommendationSystem {
    constructor() {
        this.userPreferences = new Map();
        this.itemFeatures = new Map();
    }
    
    addUserPreference(userId, itemId, rating) {
        if (!this.userPreferences.has(userId)) {
            this.userPreferences.set(userId, new Map());
        }
        this.userPreferences.get(userId).set(itemId, rating);
    }
    
    addItemFeatures(itemId, features) {
        this.itemFeatures.set(itemId, features);
    }
    
    recommend(userId, n) {
        const userPrefs = this.userPreferences.get(userId) || new Map();
        const scores = new Map();
        
        for (let [itemId, features] of this.itemFeatures) {
            if (!userPrefs.has(itemId)) {
                let score = 0;
                for (let [prefItemId, rating] of userPrefs) {
                    const prefFeatures = this.itemFeatures.get(prefItemId);
                    const similarity = this.cosineSimilarity(features, prefFeatures);
                    score += similarity * rating;
                }
                scores.set(itemId, score);
            }
        }
        
        return Array.from(scores.entries())
                   .sort((a, b) => b[1] - a[1])
                   .slice(0, n)
                   .map(([itemId]) => itemId);
    }
    
    cosineSimilarity(vec1, vec2) {
        let dotProduct = 0;
        let norm1 = 0;
        let norm2 = 0;
        
        for (let key of vec1.keys()) {
            const val1 = vec1.get(key) || 0;
            const val2 = vec2.get(key) || 0;
            dotProduct += val1 * val2;
            norm1 += val1 * val1;
            norm2 += val2 * val2;
        }
        
        return dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2));
    }
}

console.log("Day 61 - Recommendation System");
