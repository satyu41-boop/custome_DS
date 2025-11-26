class CustomArray {
    constructor() {
        this.length = 0;
        this.data = {};
    }

    // ============ CREATE ============
    // position can be: 'start', 'end', or a number (index)
    create(position, item) {
        // Add at the end
        if (position === 'end') {
            this.data[this.length] = item;
            this.length++;
            console.log(`Created ${item} at end`);
            return this.length;
        }

        // Add at the start
        if (position === 'start') {
            // Shift all elements to the right
            for (let i = this.length; i > 0; i--) {
                this.data[i] = this.data[i - 1];
            }
            this.data[0] = item;
            this.length++;
            console.log(`Created ${item} at start`);
            return this.length;
        }

        // Add at specific index
        if (typeof position === 'number') {
            if (position < 0 || position > this.length) {
                console.log("Invalid index!");
                return undefined;
            }

            // Shift elements from index to right
            for (let i = this.length; i > position; i--) {
                this.data[i] = this.data[i - 1];
            }
            this.data[position] = item;
            this.length++;
            console.log(`Created ${item} at index ${position}`);
            return this.length;
        }

        console.log("Invalid position! Use 'start', 'end', or a number");
        return undefined;
    }

    // ============ READ ============
    // type can be: 'index', 'find', or 'all'
    // value is used with 'index' (which index) or 'find' (which element to find)
    read(type, value) {
        // Get element at specific index
        if (type === 'index') {
            if (value < 0 || value >= this.length) {
                console.log("Index out of bounds!");
                return undefined;
            }
            return this.data[value];
        }

        // Find index of an element
        if (type === 'find') {
            for (let i = 0; i < this.length; i++) {
                if (this.data[i] === value) {
                    return i;
                }
            }
            return -1; // Not found
        }

        // Display all elements
        if (type === 'all') {
            let result = "[";
            for (let i = 0; i < this.length; i++) {
                result += this.data[i];
                if (i < this.length - 1) {
                    result += ", ";
                }
            }
            result += "]";
            return result;
        }

        console.log("Invalid type! Use 'index', 'find', or 'all'");
        return undefined;
    }

    // ============ UPDATE ============
    update(index, newValue) {
        if (index < 0 || index >= this.length) {
            console.log("Index out of bounds!");
            return false;
        }

        const oldValue = this.data[index];
        this.data[index] = newValue;
        console.log(`Updated index ${index}: ${oldValue} → ${newValue}`);
        return true;
    }

    // ============ DELETE ============
    // position can be: 'start', 'end', 'all', or a number (index)
    delete(position) {
        // Remove from end
        if (position === 'end') {
            if (this.length === 0) {
                console.log("Array is empty!");
                return undefined;
            }
            const lastItem = this.data[this.length - 1];
            delete this.data[this.length - 1];
            this.length--;
            console.log(`Deleted ${lastItem} from end`);
            return lastItem;
        }

        // Remove from start
        if (position === 'start') {
            if (this.length === 0) {
                console.log("Array is empty!");
                return undefined;
            }

            const firstItem = this.data[0];

            // Shift all elements to the left
            for (let i = 0; i < this.length - 1; i++) {
                this.data[i] = this.data[i + 1];
            }

            delete this.data[this.length - 1];
            this.length--;
            console.log(`Deleted ${firstItem} from start`);
            return firstItem;
        }

        // Clear all
        if (position === 'all') {
            this.data = {};
            this.length = 0;
            console.log("Deleted all elements!");
            return true;
        }

        // Remove at specific index
        if (typeof position === 'number') {
            if (position < 0 || position >= this.length) {
                console.log("Index out of bounds!");
                return undefined;
            }

            const deletedItem = this.data[position];

            // Shift elements from right to left
            for (let i = position; i < this.length - 1; i++) {
                this.data[i] = this.data[i + 1];
            }

            delete this.data[this.length - 1];
            this.length--;
            console.log(`Deleted ${deletedItem} from index ${position}`);
            return deletedItem;
        }

        console.log("Invalid position! Use 'start', 'end', 'all', or a number");
        return undefined;
    }
}

// ============ DEMO / TESTING ============

console.log("========== SIMPLIFIED CRUD (4 FUNCTIONS ONLY) ==========\n");

const myArray = new CustomArray();

// CREATE - Using one function with different positions
console.log("--- CREATE (one function, different positions) ---");
myArray.create('end', 10);      // Add at end
myArray.create('end', 20);      // Add at end
myArray.create('end', 30);      // Add at end
console.log("Array:", myArray.read('all'));

myArray.create('start', 5);     // Add at start
console.log("Array:", myArray.read('all'));

myArray.create(2, 15);          // Add at index 2
console.log("Array:", myArray.read('all'));

// READ - Using one function with different types
console.log("\n--- READ (one function, different types) ---");
console.log("Element at index 0:", myArray.read('index', 0));
console.log("Element at index 3:", myArray.read('index', 3));
console.log("Find index of 20:", myArray.read('find', 20));
console.log("Find index of 100:", myArray.read('find', 100));
console.log("All elements:", myArray.read('all'));

// UPDATE - One simple function
console.log("\n--- UPDATE (one function) ---");
myArray.update(1, 99);
console.log("Array:", myArray.read('all'));

// DELETE - Using one function with different positions
console.log("\n--- DELETE (one function, different positions) ---");
myArray.delete('end');          // Remove from end
console.log("Array:", myArray.read('all'));

myArray.delete('start');        // Remove from start
console.log("Array:", myArray.read('all'));

myArray.delete(1);              // Remove at index 1
console.log("Array:", myArray.read('all'));

console.log("\n--- Final State ---");
console.log("Array:", myArray.read('all'));
console.log("Length:", myArray.length);
