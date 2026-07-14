//solution 
class Node 
{
  constructor(key, value)
  
  {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}



class LRUCache

{
  constructor(capacity)
  
  {
    this.capacity = capacity;
    this.cache = new Map();

  
    this.head = new Node(0, 0);
    this.tail = new Node(0, 0);

    this.head.next = this.tail;
    this.tail.prev = this.head;
  }


  addNode(node) {
    node.prev = this.head;
    node.next = this.head.next;

    this.head.next.prev = node;
    this.head.next = node;
  }


  removeNode(node) {
    const prevNode = node.prev;
    const nextNode = node.next;

    prevNode.next = nextNode;
    nextNode.prev = prevNode;
  }


  moveToHead(node)
  {
    this.removeNode(node);
    this.addNode(node);
  }


  popTail() {
    const oldNode = this.tail.prev;
    this.removeNode(oldNode);
    return oldNode;
  }


  get(key) {
    let node = this.cache.get(key);

    if (!node)
    {
      return -1;
    }

    this.moveToHead(node);

    return node.value;
    
    
  }


  put(key, value) 
  
  
  {
    let node = this.cache.get(key);

    if (!node)
    {
      const newNode = new Node(key, value);

      this.cache.set(key, newNode);

      this.addNode(newNode);

      if (this.cache.size > this.capacity)
      {
        const tailNode = this.popTail();

        this.cache.delete(tailNode.key);
      }

    } else {

      node.value = value;

      this.moveToHead(node);
    }
  }

  size() 
  
  {
    return this.cache.size;
    
  }

  clear()
  
  {
    this.cache.clear();

    this.head.next = this.tail;
    this.tail.prev = this.head;
  }
}



const cache = new LRUCache(3);

cache.put(1, "A");
cache.put(2, "B");
cache.put(3, "C");

console.log(cache.get(1)); // A

cache.put(4, "D");

console.log(cache.get(2)); // -1
console.log(cache.get(1)); // A
console.log(cache.get(3)); // C
console.log(cache.get(4)); // D

console.log("Size:", cache.size());

console.log("\nCurrent Cache:");

for (const [key, node] of cache.cache)
{
  console.log(key, node.value);
}




