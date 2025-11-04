// ==========================================
// DAY 65: MUSIC PLAYER SYSTEM
// ==========================================

// Project: Music Player with Playlist
class MusicPlayer {
    constructor() {
        this.playlist = [];
        this.currentIndex = -1;
        this.isPlaying = false;
        this.isShuffled = false;
        this.originalOrder = [];
    }
    
    addSong(song) {
        this.playlist.push(song);
        if (this.isShuffled) {
            this.originalOrder.push(song);
        }
    }
    
    play(song) {
        const index = this.playlist.indexOf(song);
        if (index !== -1) {
            this.currentIndex = index;
            this.isPlaying = true;
        }
    }
    
    next() {
        if (this.currentIndex < this.playlist.length - 1) {
            this.currentIndex++;
        } else {
            this.currentIndex = 0;
        }
        return this.playlist[this.currentIndex];
    }
    
    previous() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
        } else {
            this.currentIndex = this.playlist.length - 1;
        }
        return this.playlist[this.currentIndex];
    }
    
    shuffle() {
        this.isShuffled = true;
        this.originalOrder = [...this.playlist];
        for (let i = this.playlist.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.playlist[i], this.playlist[j]] = [this.playlist[j], this.playlist[i]];
        }
    }
}

console.log("Day 65 - Music Player System");
