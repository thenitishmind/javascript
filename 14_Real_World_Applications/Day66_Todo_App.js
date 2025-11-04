// ==========================================
// DAY 66: TODO APPLICATION
// ==========================================

// Project: Todo App with Priority
class TodoApp {
    constructor() {
        this.todos = [];
        this.idCounter = 0;
    }
    
    addTodo(task, priority = 0) {
        this.todos.push({
            id: this.idCounter++,
            task,
            priority,
            completed: false,
            createdAt: Date.now()
        });
        this.sortByPriority();
    }
    
    completeTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = true;
        }
    }
    
    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
    }
    
    getTodos(filter = 'all') {
        if (filter === 'active') {
            return this.todos.filter(t => !t.completed);
        } else if (filter === 'completed') {
            return this.todos.filter(t => t.completed);
        }
        return this.todos;
    }
    
    sortByPriority() {
        this.todos.sort((a, b) => b.priority - a.priority);
    }
}

console.log("Day 66 - Todo Application");
