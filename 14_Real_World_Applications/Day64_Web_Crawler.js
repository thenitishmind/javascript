// ==========================================
// DAY 64: WEB CRAWLER
// ==========================================

// Project: Simple Web Crawler Simulator
class WebCrawler {
    constructor() {
        this.visited = new Set();
        this.queue = [];
    }
    
    crawl(startUrl, htmlParser) {
        this.queue.push(startUrl);
        this.visited.add(startUrl);
        const result = [startUrl];
        
        while (this.queue.length > 0) {
            const url = this.queue.shift();
            const urls = htmlParser.getUrls(url);
            
            for (let nextUrl of urls) {
                if (!this.visited.has(nextUrl) && this.sameHostname(startUrl, nextUrl)) {
                    this.visited.add(nextUrl);
                    this.queue.push(nextUrl);
                    result.push(nextUrl);
                }
            }
        }
        
        return result;
    }
    
    sameHostname(url1, url2) {
        try {
            const host1 = new URL(url1).hostname;
            const host2 = new URL(url2).hostname;
            return host1 === host2;
        } catch {
            return false;
        }
    }
}

console.log("Day 64 - Web Crawler");
