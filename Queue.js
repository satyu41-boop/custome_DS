// ============================================
// QUEUE - FIFO (First In First Out)
// ============================================
// Think of a line at a ticket counter:
// - People join at the REAR (back)
// - People leave from the FRONT
// - First person in line is served first

class Queue {
    constructor() {
        this.items = {};
        this.front = 0;  // Points to the first element
        this.rear = 0;   // Points to the next empty position
    }

    // ============ CREATE ============
    // Queues only allow adding to the REAR (back)
    // position parameter is kept for consistency
    create(position, data) {
        // In a queue, we ALWAYS add to the rear (end)
        this.items[this.rear] = data;
        this.rear++;
        console.log(`Created ${data} at rear (position ${this.rear - 1})`);
        return this.rear - this.front; // Return current size
    }

    // ============ READ ============
    // type: 'front' (peek), 'rear', 'find', or 'all'
    read(type, value) {
        // Peek front - look at front element without removing
        if (type === 'front') {
            if (this.front === this.rear) {
                console.log("Queue is empty!");
                return undefined;
            }
            return this.items[this.front];
        }

        // Peek rear - look at last element
        if (type === 'rear') {
            if (this.front === this.rear) {
                console.log("Queue is empty!");
                return undefined;
            }
            return this.items[this.rear - 1];
        }

        // Find index of element (relative to front)
        if (type === 'find') {
            for (let i = this.front; i < this.rear; i++) {
                if (this.items[i] === value) {
                    return i - this.front; // Relative position
                }
            }
            return -1; // Not found
        }

        // Display all elements (front to rear)
        if (type === 'all') {
            if (this.front === this.rear) {
                return "[]";
            }

            let result = "FRONT -> [";
            for (let i = this.front; i < this.rear; i++) {
                result += this.items[i];
                if (i < this.rear - 1) {
                    result += " | ";
                }
            }
            result += "] <- REAR";
            return result;
        }

        console.log("Invalid type! Use 'front', 'rear', 'find', or 'all'");
        return undefined;
    }

    // ============ UPDATE ============
    // Updating in a queue is UNUSUAL but we'll allow it for learning
    update(index, newData) {
        const actualIndex = this.front + index;

        if (index < 0 || actualIndex >= this.rear) {
            console.log("Index out of bounds!");
            return false;
        }

        const oldData = this.items[actualIndex];
        this.items[actualIndex] = newData;
        console.log(`Updated position ${index}: ${oldData} → ${newData}`);
        console.log("⚠️  Note: Updating middle of queue is not a standard queue operation!");
        return true;
    }

    // ============ DELETE ============
    // Queues only allow removing from the FRONT (dequeue)
    // position parameter is kept for consistency
    delete(position) {
        if (this.front === this.rear) {
            console.log("Queue is empty!");
            return undefined;
        }

        // Dequeue - remove from front (standard queue operation)
        if (position === 'front' || position === 'start') {
            const deletedData = this.items[this.front];
            delete this.items[this.front];
            this.front++;
            console.log(`Deleted ${deletedData} from front`);
            return deletedData;
        }

        // Clear all
        if (position === 'all') {
            this.items = {};
            this.front = 0;
            this.rear = 0;
            console.log("Deleted all elements!");
            return true;
        }

        // Other positions are NOT standard for queue
        if (position === 'rear' || position === 'end' || typeof position === 'number') {
            console.log("⚠️  Queues only remove from FRONT! Use 'front' or 'start'");
            return undefined;
        }

        console.log("Invalid position! Use 'front', 'start', or 'all'");
        return undefined;
    }

    // Helper method - check if empty
    isEmpty() {
        return this.front === this.rear;
    }

    // Helper method - get size
    size() {
        return this.rear - this.front;
    }
}

// ============ DEMO / TESTING ============

console.log("========== QUEUE (FIFO) CRUD OPERATIONS ==========\n");

const queue = new Queue();

// CREATE - Always adds to rear
console.log("--- CREATE (Enqueue to rear) ---");
queue.create('rear', 10);
queue.create('rear', 20);
queue.create('rear', 30);
console.log("Queue:", queue.read('all'));

queue.create('rear', 40);
console.log("Queue:", queue.read('all'));

// READ
console.log("\n--- READ ---");
console.log("Front element (peek):", queue.read('front'));
console.log("Rear element:", queue.read('rear'));
console.log("Find index of 20:", queue.read('find', 20));
console.log("All elements:", queue.read('all'));
console.log("Is empty?", queue.isEmpty());
console.log("Size:", queue.size());

// UPDATE (unusual for queue)
console.log("\n--- UPDATE ---");
queue.update(1, 99);
console.log("Queue:", queue.read('all'));

// DELETE - Only from front (dequeue)
console.log("\n--- DELETE (Dequeue from front) ---");
queue.delete('front');
console.log("Queue:", queue.read('all'));

queue.delete('front');
console.log("Queue:", queue.read('all'));

// Try to delete from rear (will show warning)
console.log("\nTrying to delete from rear:");
queue.delete('rear');

console.log("\n--- Final State ---");
console.log("Queue:", queue.read('all'));
console.log("Size:", queue.size());
