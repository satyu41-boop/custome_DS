// ============================================
// BINARY SEARCH TREE (BST)
// ============================================
// Tree structure where:
// - Left child < Parent
// - Right child > Parent
// - Allows efficient search, insert, delete

class TreeNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

class BinarySearchTree {
    constructor() {
        this.root = null;
        this.size = 0;
    }

    // ============ CREATE ============
    // Insert a value into the tree
    // position parameter is ignored (BST determines position automatically)
    create(position, data) {
        const newNode = new TreeNode(data);

        // If tree is empty
        if (this.root === null) {
            this.root = newNode;
            this.size++;
            console.log(`Created ${data} as root`);
            return this.size;
        }

        // Find correct position
        let current = this.root;
        while (true) {
            // Go left if data is smaller
            if (data < current.data) {
                if (current.left === null) {
                    current.left = newNode;
                    this.size++;
                    console.log(`Created ${data} to the left`);
                    return this.size;
                }
                current = current.left;
            }
            // Go right if data is larger
            else if (data > current.data) {
                if (current.right === null) {
                    current.right = newNode;
                    this.size++;
                    console.log(`Created ${data} to the right`);
                    return this.size;
                }
                current = current.right;
            }
            // Duplicate values not allowed
            else {
                console.log(`${data} already exists!`);
                return undefined;
            }
        }
    }

    // ============ READ ============
    // type: 'find' (check if exists), 'min', 'max', or 'all' (inorder)
    read(type, value) {
        // Find if value exists
        if (type === 'find') {
            let current = this.root;
            while (current !== null) {
                if (value === current.data) {
                    return true; // Found
                } else if (value < current.data) {
                    current = current.left;
                } else {
                    current = current.right;
                }
            }
            return false; // Not found
        }

        // Find minimum value (leftmost node)
        if (type === 'min') {
            if (this.root === null) {
                console.log("Tree is empty!");
                return undefined;
            }
            let current = this.root;
            while (current.left !== null) {
                current = current.left;
            }
            return current.data;
        }

        // Find maximum value (rightmost node)
        if (type === 'max') {
            if (this.root === null) {
                console.log("Tree is empty!");
                return undefined;
            }
            let current = this.root;
            while (current.right !== null) {
                current = current.right;
            }
            return current.data;
        }

        // Display all values (inorder: left-root-right)
        if (type === 'all') {
            const result = [];
            this._inorderTraversal(this.root, result);
            return result.length > 0 ? result.join(', ') : "[]";
        }

        console.log("Invalid type! Use 'find', 'min', 'max', or 'all'");
        return undefined;
    }

    // Helper for inorder traversal
    _inorderTraversal(node, result) {
        if (node !== null) {
            this._inorderTraversal(node.left, result);
            result.push(node.data);
            this._inorderTraversal(node.right, result);
        }
    }

    // ============ UPDATE ============
    // Update is tricky in BST - we delete old and insert new
    update(oldValue, newValue) {
        // Check if old value exists
        if (!this.read('find', oldValue)) {
            console.log(`${oldValue} not found!`);
            return false;
        }

        // Delete old value
        this.delete('value', oldValue);

        // Insert new value
        this.create(null, newValue);

        console.log(`Updated: ${oldValue} → ${newValue}`);
        return true;
    }

    // ============ DELETE ============
    // position: 'value' (delete specific value), 'min', 'max', or 'all'
    delete(position, value) {
        // Delete specific value
        if (position === 'value') {
            this.root = this._deleteNode(this.root, value);
            return true;
        }

        // Delete minimum (leftmost)
        if (position === 'min') {
            const minVal = this.read('min');
            if (minVal !== undefined) {
                this.root = this._deleteNode(this.root, minVal);
                console.log(`Deleted min value: ${minVal}`);
            }
            return minVal;
        }

        // Delete maximum (rightmost)
        if (position === 'max') {
            const maxVal = this.read('max');
            if (maxVal !== undefined) {
                this.root = this._deleteNode(this.root, maxVal);
                console.log(`Deleted max value: ${maxVal}`);
            }
            return maxVal;
        }

        // Clear all
        if (position === 'all') {
            this.root = null;
            this.size = 0;
            console.log("Deleted all nodes!");
            return true;
        }

        console.log("Invalid position! Use 'value', 'min', 'max', or 'all'");
        return undefined;
    }

    // Helper to delete a node
    _deleteNode(node, value) {
        if (node === null) {
            return null;
        }

        // Find the node
        if (value < node.data) {
            node.left = this._deleteNode(node.left, value);
        } else if (value > node.data) {
            node.right = this._deleteNode(node.right, value);
        } else {
            // Node found - 3 cases:

            // Case 1: No children (leaf node)
            if (node.left === null && node.right === null) {
                this.size--;
                console.log(`Deleted ${value} (leaf node)`);
                return null;
            }

            // Case 2: One child
            if (node.left === null) {
                this.size--;
                console.log(`Deleted ${value} (one child - right)`);
                return node.right;
            }
            if (node.right === null) {
                this.size--;
                console.log(`Deleted ${value} (one child - left)`);
                return node.left;
            }

            // Case 3: Two children
            // Find minimum in right subtree
            let minRight = node.right;
            while (minRight.left !== null) {
                minRight = minRight.left;
            }

            // Replace node's data with successor
            node.data = minRight.data;

            // Delete the successor
            node.right = this._deleteNode(node.right, minRight.data);
            console.log(`Deleted ${value} (two children, replaced with ${node.data})`);
        }

        return node;
    }
}

// ============ DEMO / TESTING ============

console.log("========== BINARY SEARCH TREE CRUD OPERATIONS ==========\n");

const bst = new BinarySearchTree();

// CREATE
console.log("--- CREATE ---");
bst.create(null, 50);
bst.create(null, 30);
bst.create(null, 70);
bst.create(null, 20);
bst.create(null, 40);
bst.create(null, 60);
bst.create(null, 80);
console.log("Tree (inorder):", bst.read('all'));
console.log("Size:", bst.size);

// Try to insert duplicate
bst.create(null, 50);

// READ
console.log("\n--- READ ---");
console.log("Find 40:", bst.read('find', 40));
console.log("Find 100:", bst.read('find', 100));
console.log("Min value:", bst.read('min'));
console.log("Max value:", bst.read('max'));
console.log("All values (sorted):", bst.read('all'));

// UPDATE
console.log("\n--- UPDATE ---");
bst.update(30, 35);
console.log("Tree after update:", bst.read('all'));

// DELETE
console.log("\n--- DELETE ---");
bst.delete('value', 20);
console.log("After deleting 20:", bst.read('all'));

bst.delete('min');
console.log("After deleting min:", bst.read('all'));

bst.delete('value', 50);
console.log("After deleting 50 (root with 2 children):", bst.read('all'));

console.log("\n--- Final State ---");
console.log("Tree:", bst.read('all'));
console.log("Size:", bst.size);
