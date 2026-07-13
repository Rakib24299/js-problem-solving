# 1. Deep Object Flattener

## Problem

Write a function that converts a deeply nested object into a flat object using dot notation.

### Input

```javascript
const obj = {
  name: "Joy",
  address: {
    city: "Dhaka",
    country: {
      code: "BD",
      name: "Bangladesh",
    },
  },
  age: 25,
};
```

### Expected Output

```javascript
{
  "name": "Joy",
  "address.city": "Dhaka",
  "address.country.code": "BD",
  "address.country.name": "Bangladesh",
  "age": 25
}
```

### Requirements

- Handle unlimited nesting.
- Do not use any external library.
- Use recursion.

---

# 2. Group Orders by Customer

## Problem

Group orders by customer and calculate the total purchase amount and total number of orders.

### Input

```javascript
const orders = [
  { customer: "Alice", amount: 120 },
  { customer: "Bob", amount: 50 },
  { customer: "Alice", amount: 80 },
  { customer: "John", amount: 40 },
  { customer: "Bob", amount: 70 },
];
```

### Expected Output

```javascript
{
  Alice: {
    total: 200,
    orders: 2
  },
  Bob: {
    total: 120,
    orders: 2
  },
  John: {
    total: 40,
    orders: 1
  }
}
```

---

# 3. Find Missing Numbers

## Problem

Given an array of sorted numbers, find all missing numbers.

### Input

```javascript
const numbers = [1, 2, 3, 5, 6, 9, 10, 15];
```

### Expected Output

```javascript
[4, 7, 8, 11, 12, 13, 14];
```

### Requirements

- Target O(n) time complexity.
- Avoid nested loops.

---

# 4. Implement Your Own Array.map()

## Problem

Create your own implementation of `Array.prototype.map()`.

### Function Signature

```javascript
Array.prototype.myMap = function (callback) {};
```

### Example

```javascript
const nums = [1, 2, 3];

nums.myMap((x) => x * 2);

// [2,4,6]
```

### Requirements

Support:

- callback
- current index
- original array
- empty arrays

---

# 5. First Non-Repeating Character

## Problem

Find the first character that appears only once.

### Input

```javascript
"javascript";
```

### Output

```javascript
"j";
```

### Input

```javascript
"aabbccd";
```

### Output

```javascript
"d";
```

### Input

```javascript
"aabbcc";
```

### Output

```javascript
null;
```

---

# 6. Merge Overlapping Intervals

## Problem

Merge all overlapping intervals.

### Input

```javascript
[
  [1, 3],
  [2, 5],
  [8, 10],
  [9, 12],
  [15, 18],
];
```

### Expected Output

```javascript
[
  [1, 5],
  [8, 12],
  [15, 18],
];
```

### Requirements

- Sort the intervals first.
- Merge efficiently.

---

# 7. Build a Mini Event Emitter

## Problem

Implement a simple EventEmitter class.

### API

```javascript
const emitter = new EventEmitter();

emitter.on("login", callback);

emitter.emit("login", data);

emitter.off("login", callback);

emitter.once("login", callback);
```

### Requirements

Implement:

- on()
- off()
- emit()
- once()

---

# 8. Balanced Brackets Checker

## Problem

Determine whether brackets are balanced.

### Input

```javascript
"{[()]}";
```

### Output

```javascript
true;
```

### Input

```javascript
"{[(])}";
```

### Output

```javascript
false;
```

### Supported Brackets

```
()

{}

[]

<>
```

### Hint

Use a stack.

---

# 9. Deep Clone an Object

## Problem

Implement your own deep clone function.

### Function Signature

```javascript
deepClone(obj);
```

### Requirements

Support:

- Objects
- Arrays
- Nested objects
- Nested arrays
- Dates

Changing the cloned object should never modify the original object.

### Bonus

Support circular references.

---

# 10. Build an LRU Cache

## Problem

Implement an LRU (Least Recently Used) Cache.

### Example

```javascript
const cache = new LRUCache(3);

cache.put(1, "A");
cache.put(2, "B");
cache.put(3, "C");

cache.get(1);

cache.put(4, "D");
```

### Expected Cache

```
1
3
4
```

Because key `2` is the least recently used and should be removed.

### Required Methods

```javascript
put(key, value);

get(key);

size();

clear();
```

### Target Complexity

- get() → O(1)
- put() → O(1)

### Hint

Use:

- Map
- Doubly Linked List

---
