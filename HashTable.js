// ============================================
// HASH TABLE
// ============================================
// Key-value storage with O(1) average access time
// Uses hash function to convert key to index
// Handles collisions with chaining (linked list)

class HashTable {
    constructor(size = 10) {
        this.table = new Array(size);
        this.size = size;
        this.count = 0; // Number of key-value pairs
    }

    // Hash function - converts key to index
    _hash(key) {
        let hash = 0;
        const keyStr = String(key);
        for (let i = 0; i < keyStr.length; i++) {
            hash = (hash + keyStr.charCodeAt(i)) % this.size;
        }
        return hash;
    }

    // ============ CREATE ============
    // Insert key-value pair
    // position parameter is ignored (hash determines position)
    create(position, key, value) {
        // Handle different parameter formats
        if (arguments.length === 2) {
            // create(key, value) format
            value = key;
            key = position;
        }

        const index = this._hash(key);

        // If slot is empty, create new array for chaining
        if (!this.table[index]) {
            this.table[index] = [];
        }

        // Check if key already exists (update instead)
        for (let i = 0; i < this.table[index].length; i++) {
            if (this.table[index][i][0] === key) {
                this.table[index][i][1] = value;
                console.log(`Updated existing key "${key}" to ${value}`);
                return this.count;
            }
        }

        // Add new key-value pair
        this.table[index].push([key, value]);
        this.count++;
        console.log(`Created "${key}": ${value} at index ${index}`);
        return this.count;
    }

    // ============ READ ============
    // type: 'key' (get value), 'exists' (check if key exists), or 'all'
    read(type, key) {
        // Get value by key
        if (type === 'key') {
            const index = this._hash(key);

            if (!this.table[index]) {
                return undefined;
            }

            // Search in the chain
            for (let i = 0; i < this.table[index].length; i++) {
                if (this.table[index][i][0] === key) {
                    return this.table[index][i][1];
                }
            }
            return undefined;
        }

        // Check if key exists
        if (type === 'exists') {
            const index = this._hash(key);

            if (!this.table[index]) {
                return false;
            }

            for (let i = 0; i < this.table[index].length; i++) {
                if (this.table[index][i][0] === key) {
                    return true;
                }
            }
            return false;
        }

        // Display all key-value pairs
        if (type === 'all') {
            const pairs = [];
            for (let i = 0; i < this.table.length; i++) {
                if (this.table[i]) {
                    for (let j = 0; j < this.table[i].length; j++) {
                        const [k, v] = this.table[i][j];
                        pairs.push(`"${k}": ${v}`);
                    }
                }
            }
            return pairs.length > 0 ? `{${pairs.join(', ')}}` : "{}";
        }

        console.log("Invalid type! Use 'key', 'exists', or 'all'");
        return undefined;
    }

    // ============ UPDATE ============
    // Update value for a key
    update(key, newValue) {
        const index = this._hash(key);

        if (!this.table[index]) {
            console.log(`Key "${key}" not found!`);
            return false;
        }

        // Find and update the key
        for (let i = 0; i < this.table[index].length; i++) {
            if (this.table[index][i][0] === key) {
                const oldValue = this.table[index][i][1];
                this.table[index][i][1] = newValue;
                console.log(`Updated "${key}": ${oldValue} → ${newValue}`);
                return true;
            }
        }

        console.log(`Key "${key}" not found!`);
        return false;
    }

    // ============ DELETE ============
    // position: 'key' (delete by key) or 'all'
    delete(position, key) {
        // Delete by key
        if (position === 'key') {
            const index = this._hash(key);

            if (!this.table[index]) {
                console.log(`Key "${key}" not found!`);
                return undefined;
            }

            // Find and remove the key
            for (let i = 0; i < this.table[index].length; i++) {
                if (this.table[index][i][0] === key) {
                    const deletedValue = this.table[index][i][1];

                    // Remove from array
                    for (let j = i; j < this.table[index].length - 1; j++) {
                        this.table[index][j] = this.table[index][j + 1];
                    }
                    this.table[index].length--;

                    this.count--;
                    console.log(`Deleted "${key}": ${deletedValue}`);
                    return deletedValue;
                }
            }

            console.log(`Key "${key}" not found!`);
            return undefined;
        }

        // Clear all
        if (position === 'all') {
            this.table = new Array(this.size);
            this.count = 0;
            console.log("Deleted all key-value pairs!");
            return true;
        }

        console.log("Invalid position! Use 'key' or 'all'");
        return undefined;
    }

    // Helper - get load factor
    loadFactor() {
        return this.count / this.size;
    }
}

// ============ DEMO / TESTING ============

console.log("========== HASH TABLE CRUD OPERATIONS ==========\n");

const hash = new HashTable(10);

// CREATE
console.log("--- CREATE ---");
hash.create('name', 'Alice');
hash.create('age', 25);
hash.create('city', 'Mumbai');
hash.create('job', 'Developer');
console.log("Hash Table:", hash.read('all'));
console.log("Count:", hash.count);

// Try to insert duplicate key (will update)
hash.create('age', 26);
console.log("After re-inserting age:", hash.read('all'));

// READ
console.log("\n--- READ ---");
console.log("Get 'name':", hash.read('key', 'name'));
console.log("Get 'age':", hash.read('key', 'age'));
console.log("Check 'city' exists:", hash.read('exists', 'city'));
console.log("Check 'country' exists:", hash.read('exists', 'country'));
console.log("All pairs:", hash.read('all'));

// UPDATE
console.log("\n--- UPDATE ---");
hash.update('city', 'Delhi');
hash.update('name', 'Bob');
console.log("Hash Table:", hash.read('all'));

// DELETE
console.log("\n--- DELETE ---");
hash.delete('key', 'age');
console.log("After deleting 'age':", hash.read('all'));

hash.delete('key', 'job');
console.log("After deleting 'job':", hash.read('all'));

console.log("\n--- Final State ---");
console.log("Hash Table:", hash.read('all'));
console.log("Count:", hash.count);
console.log("Load Factor:", hash.loadFactor());
