// ==========================================
// DAY 67: SOCIAL NETWORK FEATURES
// ==========================================

// Project: Social Network - Friends & Posts
class SocialNetwork {
    constructor() {
        this.users = new Map();
        this.posts = [];
    }
    
    addUser(userId, name) {
        this.users.set(userId, {
            name,
            friends: new Set(),
            posts: []
        });
    }
    
    addFriend(userId1, userId2) {
        if (this.users.has(userId1) && this.users.has(userId2)) {
            this.users.get(userId1).friends.add(userId2);
            this.users.get(userId2).friends.add(userId1);
        }
    }
    
    createPost(userId, content) {
        if (this.users.has(userId)) {
            const post = { userId, content, timestamp: Date.now(), likes: 0 };
            this.posts.push(post);
            this.users.get(userId).posts.push(post);
            return post;
        }
        return null;
    }
    
    getFeed(userId) {
        if (!this.users.has(userId)) return [];
        
        const user = this.users.get(userId);
        const feed = [];
        
        for (let friendId of user.friends) {
            const friendPosts = this.users.get(friendId).posts;
            feed.push(...friendPosts);
        }
        
        feed.sort((a, b) => b.timestamp - a.timestamp);
        return feed.slice(0, 10);
    }
}

console.log("Day 67 - Social Network");
