# 📚 DSA Projects with Explanations

## 🎯 E-Commerce Product Management System

This comprehensive project demonstrates multiple Data Structures and Algorithms concepts through a real-world e-commerce application.

### 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Data Structures Used](#data-structures-used)
3. [Algorithms Implemented](#algorithms-implemented)
4. [How to Run](#how-to-run)
5. [Learning Outcomes](#learning-outcomes)

---

## 🎯 Project Overview

The E-Commerce Product Management System integrates multiple DSA concepts to create a functional product catalog with:
- Fast product lookup
- Top selling products tracking
- Search autocomplete
- Product recommendations
- Price range queries
- Inventory optimization

---

## 📊 Data Structures Used

### 1. **Hash Table (Map)**
**Purpose**: Fast product lookup by ID
- **Time Complexity**: O(1) average for get/set operations
- **Use Case**: Storing product catalog for instant access
- **Location**: `ProductCatalog` class

**Why Hash Table?**
- Need O(1) lookup for product information
- Perfect for key-value storage
- No ordering required for basic operations

### 2. **Max Heap (Priority Queue)**
**Purpose**: Track top-selling products
- **Time Complexity**: 
  - Insert: O(log n)
  - Extract Max: O(log n)
  - Get Top K: O(k log n)
- **Use Case**: Maintain top K products efficiently
- **Location**: `MaxHeap` class

**Why Heap?**
- Need quick access to maximum element
- Efficiently maintain top K elements
- Better than sorting entire list every time

### 3. **Trie (Prefix Tree)**
**Purpose**: Product search autocomplete
- **Time Complexity**: 
  - Insert: O(m) where m is word length
  - Search: O(m + k) where k is results
- **Use Case**: Fast prefix-based search
- **Location**: `ProductSearch` class

**Why Trie?**
- Efficient for prefix matching
- Better than linear search through all products
- Scales well with large product catalogs

### 4. **Graph (Adjacency List)**
**Purpose**: Product recommendation system
- **Time Complexity**: O(V + E) for BFS traversal
- **Use Case**: Finding related products
- **Location**: `RecommendationGraph` class

**Why Graph?**
- Natural representation of relationships
- BFS finds related products efficiently
- Can add weights for recommendation strength

### 5. **Binary Search Tree**
**Purpose**: Price range queries
- **Time Complexity**: O(h + k) where h is height, k is results
- **Use Case**: Find products in price range
- **Location**: `PriceRangeTree` class

**Why BST?**
- Efficient range queries
- Sorted traversal
- Better than checking all products

### 6. **Dynamic Programming Table**
**Purpose**: Inventory optimization
- **Time Complexity**: O(n × W) where n is products, W is capacity
- **Use Case**: Maximize profit with limited space
- **Location**: `InventoryOptimizer` class

**Why DP?**
- Solves optimization problem optimally
- Avoids recomputation with memoization
- Classic knapsack problem application

---

## 🔧 Algorithms Implemented

### 1. Hash Table Operations
```javascript
// Average O(1) lookup
getProduct(productId)
addProduct(productId, data)
```

### 2. Heap Operations
```javascript
// Heapify operations maintain heap property
insert(product)          // O(log n)
extractMax()             // O(log n)
getTopK(k)               // O(k log n)
```

### 3. Trie Search
```javascript
// Prefix matching
insert(productName, id)  // O(m)
search(prefix)           // O(m + k)
autocomplete(prefix)     // O(m + k)
```

### 4. Graph BFS
```javascript
// Breadth-first search for recommendations
getRecommendations(productId)  // O(V + E)
```

### 5. BST Range Query
```javascript
// In-order traversal with range filtering
getProductsInRange(min, max)   // O(h + k)
```

### 6. Knapsack DP
```javascript
// 0/1 Knapsack problem
optimizeInventory(products, capacity)  // O(n × W)
```

---

## 🚀 How to Run

1. **Install Node.js** (if not already installed)

2. **Run the project**:
```bash
node Project_With_Explanations.js
```

3. **Expected Output**:
- Products added to system
- Purchase simulations
- Top selling products
- Search results
- Recommendations
- Price range queries
- Inventory optimization

---

## 📈 Learning Outcomes

After studying this project, you will understand:

✅ **Hash Tables**: Fast key-value lookups  
✅ **Heaps**: Priority queues and top-K problems  
✅ **Tries**: String matching and autocomplete  
✅ **Graphs**: Relationship modeling and BFS  
✅ **BSTs**: Sorted data and range queries  
✅ **Dynamic Programming**: Optimization problems  

---

## 🎓 Key Concepts Demonstrated

### Time Complexity Comparison

| Operation | Hash Table | Heap | Trie | Graph | BST | DP |
|-----------|------------|------|------|-------|-----|-----|
| Insert | O(1) | O(log n) | O(m) | O(1) | O(h) | O(n×W) |
| Search | O(1) | - | O(m+k) | O(V+E) | O(h) | - |
| Get Max | - | O(1) | - | - | - | - |
| Range Query | O(n) | - | - | - | O(h+k) | - |

### When to Use Each Structure

- **Hash Table**: When you need O(1) lookup by key
- **Heap**: When you need priority-based access (top K)
- **Trie**: When working with strings and prefixes
- **Graph**: When modeling relationships
- **BST**: When you need sorted data with range queries
- **DP**: When solving optimization problems

---

## 💡 Real-World Applications

1. **E-commerce Platforms**: Amazon, eBay use similar systems
2. **Search Engines**: Google autocomplete uses Tries
3. **Social Media**: Recommendation systems use Graphs
4. **Inventory Management**: DP for warehouse optimization
5. **Product Ranking**: Heaps for top-selling items

---

## 🔍 Further Learning

- Study each data structure individually
- Experiment with different input sizes
- Measure actual performance
- Try optimizing the algorithms
- Add new features using other DSA concepts

---

**Happy Learning! 🚀**

