// ============================================
// STACK - LIFO (Last In First Out)
// ============================================
// Think of a stack of plates:
// - You add plates on top
// - You remove plates from top
// - You can only access the top plate

class Stack {
    constructor() {
        this.items = {};
        this.top = 0; // Points to the next empty position
    }

    // ============ CREATE ============
    // Stacks only allow adding to the TOP
    // position parameter is ignored, kept for consistency
    create(position, data) {
        // In a stack, we ALWAYS add to the top
        this.items[this.top] = data;
        this.top++;
        console.log(`Created ${data} at top (position ${this.top - 1})`);
        return this.top;
    }

    // ============ READ ============
    // type: 'top' (peek), 'find', or 'all'
    read(type, value) {
        // Peek - look at top element without removing
        if (type === 'top') {
            if (this.top === 0) {
                console.log("Stack is empty!");
                return undefined;
            }
            return this.items[this.top - 1];
        }

        // Find index of element (from bottom)
        if (type === 'find') {
            for (let i = 0; i < this.top; i++) {
                if (this.items[i] === value) {
                    return i;
                }
            }
            return -1; // Not found
        }

        // Display all elements (bottom to top)
        if (type === 'all') {
            if (this.top === 0) {
                return "[]";
            }

            let result = "[";
            for (let i = 0; i < this.top; i++) {
                result += this.items[i];
                if (i < this.top - 1) {
                    result += " | ";
                }
            }
            result += "] <- TOP";
            return result;
        }

        console.log("Invalid type! Use 'top', 'find', or 'all'");
        return undefined;
    }

    // ============ UPDATE ============
    // Updating in a stack is UNUSUAL but we'll allow it for learning
    update(index, newData) {
        if (index < 0 || index >= this.top) {
            console.log("Index out of bounds!");
            return false;
        }

        const oldData = this.items[index];
        this.items[index] = newData;
        console.log(`Updated index ${index}: ${oldData} → ${newData}`);
        console.log("⚠️  Note: Updating middle of stack is not a standard stack operation!");
        return true;
    }

    // ============ DELETE ============
    // Stacks only allow removing from the TOP (pop)
    // position parameter is kept for consistency
    delete(position) {
        if (this.top === 0) {
            console.log("Stack is empty!");
            return undefined;
        }

        // Pop - remove from top (standard stack operation)
        if (position === 'top' || position === 'end') {
            this.top--;
            const deletedData = this.items[this.top];
            delete this.items[this.top];
            console.log(`Deleted ${deletedData} from top`);
            return deletedData;
        }

        // Clear all
        if (position === 'all') {
            this.items = {};
            this.top = 0;
            console.log("Deleted all elements!");
            return true;
        }

        // Other positions are NOT standard for stack
        if (position === 'start' || typeof position === 'number') {
            console.log("⚠️  Stacks only remove from TOP! Use 'top' or 'end'");
            return undefined;
        }

        console.log("Invalid position! Use 'top', 'end', or 'all'");
        return undefined;
    }

    // Helper method - check if empty
    isEmpty() {
        return this.top === 0;
    }

    // Helper method - get size
    size() {
        return this.top;
    }
}

// ============ DEMO / TESTING ============

console.log("========== STACK (LIFO) CRUD OPERATIONS ==========\n");

const stack = new Stack();

// CREATE - Always adds to top
console.log("--- CREATE (Push to top) ---");
stack.create('top', 10);
stack.create('top', 20);
stack.create('top', 30);
console.log("Stack:", stack.read('all'));

stack.create('top', 40);
console.log("Stack:", stack.read('all'));

// READ
console.log("\n--- READ ---");
console.log("Top element (peek):", stack.read('top'));
console.log("Find index of 20:", stack.read('find', 20));
console.log("All elements:", stack.read('all'));
console.log("Is empty?", stack.isEmpty());
console.log("Size:", stack.size());

// UPDATE (unusual for stack)
console.log("\n--- UPDATE ---");
stack.update(1, 99);
console.log("Stack:", stack.read('all'));

// DELETE - Only from top (pop)
console.log("\n--- DELETE (Pop from top) ---");
stack.delete('top');
console.log("Stack:", stack.read('all'));

stack.delete('top');
console.log("Stack:", stack.read('all'));

// Try to delete from start (will show warning)
console.log("\nTrying to delete from start:");
stack.delete('start');

console.log("\n--- Final State ---");
console.log("Stack:", stack.read('all'));
console.log("Size:", stack.size());
