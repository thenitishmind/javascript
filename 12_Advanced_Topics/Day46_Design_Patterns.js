// ==========================================
// DAY 46: DESIGN DATA STRUCTURES
// ==========================================

// Project 1: Design HashMap
class MyHashMap {
    constructor() {
        this.buckets = Array(1000).fill().map(() => []);
        this.size = 1000;
    }
    
    hash(key) {
        return key % this.size;
    }
    
    put(key, value) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        const existing = bucket.find(item => item[0] === key);
        
        if (existing) {
            existing[1] = value;
        } else {
            bucket.push([key, value]);
        }
    }
    
    get(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        const item = bucket.find(item => item[0] === key);
        return item ? item[1] : -1;
    }
    
    remove(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        const itemIndex = bucket.findIndex(item => item[0] === key);
        if (itemIndex !== -1) {
            bucket.splice(itemIndex, 1);
        }
    }
}

// Project 2: Design Twitter
class Twitter {
    constructor() {
        this.users = new Map();
        this.tweets = [];
    }
    
    postTweet(userId, tweetId) {
        this.tweets.push({ userId, tweetId, timestamp: Date.now() });
    }
    
    getNewsFeed(userId) {
        const following = this.users.get(userId) || new Set();
        following.add(userId);
        
        return this.tweets
            .filter(tweet => following.has(tweet.userId))
            .sort((a, b) => b.timestamp - a.timestamp)
            .slice(0, 10)
            .map(tweet => tweet.tweetId);
    }
    
    follow(followerId, followeeId) {
        if (!this.users.has(followerId)) {
            this.users.set(followerId, new Set());
        }
        this.users.get(followerId).add(followeeId);
    }
    
    unfollow(followerId, followeeId) {
        if (this.users.has(followerId)) {
            this.users.get(followerId).delete(followeeId);
        }
    }
}

// Project 3: Design Hit Counter
class HitCounter {
    constructor() {
        this.hits = [];
    }
    
    hit(timestamp) {
        this.hits.push(timestamp);
    }
    
    getHits(timestamp) {
        while (this.hits.length > 0 && this.hits[0] <= timestamp - 300) {
            this.hits.shift();
        }
        return this.hits.length;
    }
}

console.log("Day 46 - Design Data Structures");
