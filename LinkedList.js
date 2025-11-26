// ============================================
// LINKED LIST - Singly Linked List
// ============================================
// Elements are connected via pointers (next)
// Each node has: data + pointer to next node

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.length = 0;
    }

    // ============ CREATE ============
    // position: 'start', 'end', or number (index)
    create(position, data) {
        const newNode = new Node(data);

        // Add at start (beginning)
        if (position === 'start') {
            newNode.next = this.head;
            this.head = newNode;
            this.length++;
            console.log(`Created ${data} at start`);
            return this.length;
        }

        // Add at end
        if (position === 'end') {
            // If list is empty, new node becomes head
            if (this.head === null) {
                this.head = newNode;
                this.length++;
                console.log(`Created ${data} at end (empty list)`);
                return this.length;
            }

            // Traverse to the last node
            let current = this.head;
            while (current.next !== null) {
                current = current.next;
            }
            current.next = newNode;
            this.length++;
            console.log(`Created ${data} at end`);
            return this.length;
        }

        // Add at specific index
        if (typeof position === 'number') {
            if (position < 0 || position > this.length) {
                console.log("Invalid index!");
                return undefined;
            }

            // If inserting at position 0
            if (position === 0) {
                newNode.next = this.head;
                this.head = newNode;
                this.length++;
                console.log(`Created ${data} at index 0`);
                return this.length;
            }

            // Traverse to position - 1
            let current = this.head;
            let count = 0;
            while (count < position - 1) {
                current = current.next;
                count++;
            }

            newNode.next = current.next;
            current.next = newNode;
            this.length++;
            console.log(`Created ${data} at index ${position}`);
            return this.length;
        }

        console.log("Invalid position! Use 'start', 'end', or a number");
        return undefined;
    }

    // ============ READ ============
    // type: 'index', 'find', or 'all'
    read(type, value) {
        // Get element at specific index
        if (type === 'index') {
            if (value < 0 || value >= this.length) {
                console.log("Index out of bounds!");
                return undefined;
            }

            let current = this.head;
            let count = 0;
            while (count < value) {
                current = current.next;
                count++;
            }
            return current.data;
        }

        // Find index of element
        if (type === 'find') {
            let current = this.head;
            let index = 0;
            while (current !== null) {
                if (current.data === value) {
                    return index;
                }
                current = current.next;
                index++;
            }
            return -1; // Not found
        }

        // Display all elements
        if (type === 'all') {
            if (this.head === null) {
                return "[]";
            }

            let result = "[";
            let current = this.head;
            while (current !== null) {
                result += current.data;
                if (current.next !== null) {
                    result += " -> ";
                }
                current = current.next;
            }
            result += "]";
            return result;
        }

        console.log("Invalid type! Use 'index', 'find', or 'all'");
        return undefined;
    }

    // ============ UPDATE ============
    update(index, newData) {
        if (index < 0 || index >= this.length) {
            console.log("Index out of bounds!");
            return false;
        }

        let current = this.head;
        let count = 0;
        while (count < index) {
            current = current.next;
            count++;
        }

        const oldData = current.data;
        current.data = newData;
        console.log(`Updated index ${index}: ${oldData} → ${newData}`);
        return true;
    }

    // ============ DELETE ============
    // position: 'start', 'end', 'all', or number (index)
    delete(position) {
        if (this.head === null) {
            console.log("List is empty!");
            return undefined;
        }

        // Delete from start
        if (position === 'start') {
            const deletedData = this.head.data;
            this.head = this.head.next;
            this.length--;
            console.log(`Deleted ${deletedData} from start`);
            return deletedData;
        }

        // Delete from end
        if (position === 'end') {
            // If only one node
            if (this.head.next === null) {
                const deletedData = this.head.data;
                this.head = null;
                this.length--;
                console.log(`Deleted ${deletedData} from end`);
                return deletedData;
            }

            // Traverse to second-last node
            let current = this.head;
            while (current.next.next !== null) {
                current = current.next;
            }

            const deletedData = current.next.data;
            current.next = null;
            this.length--;
            console.log(`Deleted ${deletedData} from end`);
            return deletedData;
        }

        // Clear all
        if (position === 'all') {
            this.head = null;
            this.length = 0;
            console.log("Deleted all elements!");
            return true;
        }

        // Delete at specific index
        if (typeof position === 'number') {
            if (position < 0 || position >= this.length) {
                console.log("Index out of bounds!");
                return undefined;
            }

            // If deleting at position 0
            if (position === 0) {
                const deletedData = this.head.data;
                this.head = this.head.next;
                this.length--;
                console.log(`Deleted ${deletedData} from index 0`);
                return deletedData;
            }

            // Traverse to position - 1
            let current = this.head;
            let count = 0;
            while (count < position - 1) {
                current = current.next;
                count++;
            }

            const deletedData = current.next.data;
            current.next = current.next.next;
            this.length--;
            console.log(`Deleted ${deletedData} from index ${position}`);
            return deletedData;
        }

        console.log("Invalid position! Use 'start', 'end', 'all', or a number");
        return undefined;
    }
}

// ============ DEMO / TESTING ============

console.log("========== LINKED LIST CRUD OPERATIONS ==========\n");

const list = new LinkedList();

// CREATE
console.log("--- CREATE ---");
list.create('end', 10);
list.create('end', 20);
list.create('end', 30);
console.log("List:", list.read('all'));

list.create('start', 5);
console.log("List:", list.read('all'));

list.create(2, 15);
console.log("List:", list.read('all'));

// READ
console.log("\n--- READ ---");
console.log("Element at index 0:", list.read('index', 0));
console.log("Element at index 3:", list.read('index', 3));
console.log("Find index of 20:", list.read('find', 20));
console.log("All elements:", list.read('all'));

// UPDATE
console.log("\n--- UPDATE ---");
list.update(1, 99);
console.log("List:", list.read('all'));

// DELETE
console.log("\n--- DELETE ---");
list.delete('end');
console.log("List:", list.read('all'));

list.delete('start');
console.log("List:", list.read('all'));

list.delete(1);
console.log("List:", list.read('all'));

console.log("\n--- Final State ---");
console.log("List:", list.read('all'));
console.log("Length:", list.length);
