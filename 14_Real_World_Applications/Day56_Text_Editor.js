// ==========================================
// DAY 56: TEXT EDITOR - REAL WORLD PROJECT
// ==========================================

// Project: Text Editor with Undo/Redo
class TextEditor {
    constructor() {
        this.content = '';
        this.undoStack = [];
        this.redoStack = [];
    }
    
    insert(text) {
        this.undoStack.push(this.content);
        this.content += text;
        this.redoStack = [];
    }
    
    delete(n) {
        if (n > 0) {
            this.undoStack.push(this.content);
            this.content = this.content.slice(0, -n);
            this.redoStack = [];
        }
    }
    
    undo() {
        if (this.undoStack.length > 0) {
            this.redoStack.push(this.content);
            this.content = this.undoStack.pop();
        }
    }
    
    redo() {
        if (this.redoStack.length > 0) {
            this.undoStack.push(this.content);
            this.content = this.redoStack.pop();
        }
    }
    
    getContent() {
        return this.content;
    }
}

console.log("Day 56 - Text Editor");
