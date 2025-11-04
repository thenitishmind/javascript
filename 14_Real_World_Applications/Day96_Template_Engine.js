// ==========================================
// DAY 96: TEMPLATE ENGINE
// ==========================================

// Project: Simple Template Engine
class TemplateEngine {
    compile(template) {
        return (data) => {
            let result = template;
            
            // Replace {{variable}}
            result = result.replace(/\{\{(\w+)\}\}/g, (match, key) => {
                return data[key] !== undefined ? data[key] : match;
            });
            
            // Handle {{#if condition}}...{{/if}}
            result = result.replace(/\{\{#if\s+(\w+)\}\}(.*?)\{\{\/if\}\}/gs, (match, condition, content) => {
                return data[condition] ? content : '';
            });
            
            // Handle {{#each array}}...{{/each}}
            result = result.replace(/\{\{#each\s+(\w+)\}\}(.*?)\{\{\/each\}\}/gs, (match, arrayKey, content) => {
                const arr = data[arrayKey] || [];
                return arr.map(item => {
                    let itemContent = content;
                    itemContent = itemContent.replace(/\{\{(\w+)\}\}/g, (m, key) => {
                        return item[key] !== undefined ? item[key] : m;
                    });
                    return itemContent;
                }).join('');
            });
            
            return result;
        };
    }
}

console.log("Day 96 - Template Engine");
