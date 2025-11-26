// ============================================
// MIN HEAP
// ============================================
// Complete binary tree where:
// - Parent is smaller than children
// - Implemented using array
// - Parent at index i, children at 2i+1 and 2i+2

class MinHeap {
    constructor() {
        this.heap = [];
    }

    // Helper - get parent index
    _parent(index) {
        return Math.floor((index - 1) / 2);
    }

    // Helper - get left child index
    _leftChild(index) {
        return 2 * index + 1;
    }

    // Helper - get right child index
    _rightChild(index) {
        return 2 * index + 2;
    }

    // Helper - swap two elements
    _swap(i, j) {
        const temp = this.heap[i];
        this.heap[i] = this.heap[j];
        this.heap[j] = temp;
    }

    // Helper - heapify up (bubble up)
    _heapifyUp(index) {
        while (index > 0 && this.heap[this._parent(index)] > this.heap[index]) {
            this._swap(index, this._parent(index));
            index = this._parent(index);
        }
    }

    // Helper - heapify down (bubble down)
    _heapifyDown(index) {
        let smallest = index;
        const left = this._leftChild(index);
        const right = this._rightChild(index);

        if (left < this.heap.length && this.heap[left] < this.heap[smallest]) {
            smallest = left;
        }

        if (right < this.heap.length && this.heap[right] < this.heap[smallest]) {
            smallest = right;
        }

        if (smallest !== index) {
            this._swap(index, smallest);
            this._heapifyDown(smallest);
        }
    }

    // ============ CREATE ============
    // Insert element (always maintains heap property)
    // position parameter is ignored
    create(position, data) {
        // Add to end
        this.heap.push(data);

        // Bubble up to maintain heap property
        this._heapifyUp(this.heap.length - 1);

        console.log(`Created ${data} in heap`);
        return this.heap.length;
    }

    // ============ READ ============
    // type: 'min' (peek at minimum), 'find', or 'all'
    read(type, value) {
        // Peek at minimum (root)
        if (type === 'min') {
            if (this.heap.length === 0) {
                console.log("Heap is empty!");
                return undefined;
            }
            return this.heap[0];
        }

        // Find if element exists
        if (type === 'find') {
            for (let i = 0; i < this.heap.length; i++) {
                if (this.heap[i] === value) {
                    return i; // Return index
                }
            }
            return -1; // Not found
        }

        // Display all elements
        if (type === 'all') {
            if (this.heap.length === 0) {
                return "[]";
            }
            return `[${this.heap.join(', ')}]`;
        }

        console.log("Invalid type! Use 'min', 'find', or 'all'");
        return undefined;
    }

    // ============ UPDATE ============
    // Update element at index
    update(index, newValue) {
        if (index < 0 || index >= this.heap.length) {
            console.log("Index out of bounds!");
            return false;
        }

        const oldValue = this.heap[index];
        this.heap[index] = newValue;

        // Heapify in the appropriate direction
        if (newValue < oldValue) {
            this._heapifyUp(index);
        } else {
            this._heapifyDown(index);
        }

        console.log(`Updated index ${index}: ${oldValue} → ${newValue}`);
        return true;
    }

    // ============ DELETE ============
    // position: 'min' (extract minimum), index number, or 'all'
    delete(position) {
        if (this.heap.length === 0) {
            console.log("Heap is empty!");
            return undefined;
        }

        // Extract minimum (root)
        if (position === 'min') {
            const min = this.heap[0];

            // Move last element to root
            this.heap[0] = this.heap[this.heap.length - 1];
            this.heap.length--;

            // Bubble down to fix heap
            if (this.heap.length > 0) {
                this._heapifyDown(0);
            }

            console.log(`Deleted min: ${min}`);
            return min;
        }

        // Delete at specific index
        if (typeof position === 'number') {
            if (position < 0 || position >= this.heap.length) {
                console.log("Index out of bounds!");
                return undefined;
            }

            const deleted = this.heap[position];

            // Move last element to this position
            this.heap[position] = this.heap[this.heap.length - 1];
            this.heap.length--;

            // Heapify in appropriate direction
            if (this.heap.length > 0 && position < this.heap.length) {
                this._heapifyUp(position);
                this._heapifyDown(position);
            }

            console.log(`Deleted ${deleted} at index ${position}`);
            return deleted;
        }

        // Clear all
        if (position === 'all') {
            this.heap = [];
            console.log("Deleted all elements!");
            return true;
        }

        console.log("Invalid position! Use 'min', index number, or 'all'");
        return undefined;
    }

    // Helper - get size
    size() {
        return this.heap.length;
    }

    // Helper - check if empty
    isEmpty() {
        return this.heap.length === 0;
    }
}

// ============ DEMO / TESTING ============

console.log("========== MIN HEAP CRUD OPERATIONS ==========\n");

const heap = new MinHeap();

// CREATE
console.log("--- CREATE ---");
heap.create(null, 50);
heap.create(null, 30);
heap.create(null, 70);
heap.create(null, 20);
heap.create(null, 40);
heap.create(null, 60);
heap.create(null, 10);
console.log("Heap:", heap.read('all'));
console.log("Size:", heap.size());

// READ
console.log("\n--- READ ---");
console.log("Minimum (peek):", heap.read('min'));
console.log("Find 40:", heap.read('find', 40));
console.log("Find 100:", heap.read('find', 100));
console.log("All elements:", heap.read('all'));

// UPDATE
console.log("\n--- UPDATE ---");
heap.update(3, 5);
console.log("After updating index 3 to 5:", heap.read('all'));
console.log("New minimum:", heap.read('min'));

// DELETE
console.log("\n--- DELETE ---");
heap.delete('min');
console.log("After extracting min:", heap.read('all'));

heap.delete('min');
console.log("After extracting min again:", heap.read('all'));

heap.delete(1);
console.log("After deleting at index 1:", heap.read('all'));

console.log("\n--- Final State ---");
console.log("Heap:", heap.read('all'));
console.log("Size:", heap.size());
console.log("Minimum:", heap.read('min'));
