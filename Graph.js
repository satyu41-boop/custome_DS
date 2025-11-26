// ============================================
// GRAPH (Adjacency List)
// ============================================
// Collection of vertices (nodes) and edges (connections)
// Adjacency list: Each vertex stores list of its neighbors
// Supports both directed and undirected graphs

class Graph {
    constructor(directed = false) {
        this.adjacencyList = {};
        this.directed = directed;
        this.vertexCount = 0;
        this.edgeCount = 0;
    }

    // ============ CREATE ============
    // type: 'vertex' or 'edge'
    // For vertex: create(type, vertexName)
    // For edge: create(type, from, to, weight)
    create(type, ...args) {
        // Add vertex
        if (type === 'vertex') {
            const vertex = args[0];

            if (this.adjacencyList[vertex] !== undefined) {
                console.log(`Vertex "${vertex}" already exists!`);
                return false;
            }

            this.adjacencyList[vertex] = [];
            this.vertexCount++;
            console.log(`Created vertex "${vertex}"`);
            return true;
        }

        // Add edge
        if (type === 'edge') {
            const from = args[0];
            const to = args[1];
            const weight = args[2] || 1; // Default weight is 1

            // Create vertices if they don't exist
            if (this.adjacencyList[from] === undefined) {
                this.create('vertex', from);
            }
            if (this.adjacencyList[to] === undefined) {
                this.create('vertex', to);
            }

            // Check if edge already exists
            for (let i = 0; i < this.adjacencyList[from].length; i++) {
                if (this.adjacencyList[from][i].vertex === to) {
                    console.log(`Edge ${from} -> ${to} already exists!`);
                    return false;
                }
            }

            // Add edge
            this.adjacencyList[from].push({ vertex: to, weight: weight });
            this.edgeCount++;

            // If undirected, add reverse edge
            if (!this.directed) {
                this.adjacencyList[to].push({ vertex: from, weight: weight });
            }

            const direction = this.directed ? '->' : '--';
            console.log(`Created edge ${from} ${direction} ${to} (weight: ${weight})`);
            return true;
        }

        console.log("Invalid type! Use 'vertex' or 'edge'");
        return false;
    }

    // ============ READ ============
    // type: 'vertex' (check if exists), 'neighbors', 'edge', or 'all'
    read(type, ...args) {
        // Check if vertex exists
        if (type === 'vertex') {
            const vertex = args[0];
            return this.adjacencyList[vertex] !== undefined;
        }

        // Get neighbors of a vertex
        if (type === 'neighbors') {
            const vertex = args[0];

            if (this.adjacencyList[vertex] === undefined) {
                console.log(`Vertex "${vertex}" not found!`);
                return undefined;
            }

            const neighbors = this.adjacencyList[vertex].map(
                edge => `${edge.vertex}(${edge.weight})`
            );
            return neighbors.length > 0 ? neighbors.join(', ') : "none";
        }

        // Check if edge exists
        if (type === 'edge') {
            const from = args[0];
            const to = args[1];

            if (this.adjacencyList[from] === undefined) {
                return false;
            }

            for (let i = 0; i < this.adjacencyList[from].length; i++) {
                if (this.adjacencyList[from][i].vertex === to) {
                    return true;
                }
            }
            return false;
        }

        // Display all vertices and edges
        if (type === 'all') {
            let result = "";
            const vertices = Object.keys(this.adjacencyList);

            for (let i = 0; i < vertices.length; i++) {
                const vertex = vertices[i];
                const edges = this.adjacencyList[vertex];

                result += vertex + " -> ";
                if (edges.length === 0) {
                    result += "[]";
                } else {
                    const edgeStrs = edges.map(e => `${e.vertex}(${e.weight})`);
                    result += `[${edgeStrs.join(', ')}]`;
                }
                if (i < vertices.length - 1) {
                    result += "\n";
                }
            }

            return result || "Graph is empty";
        }

        console.log("Invalid type! Use 'vertex', 'neighbors', 'edge', or 'all'");
        return undefined;
    }

    // ============ UPDATE ============
    // Update edge weight
    update(from, to, newWeight) {
        if (this.adjacencyList[from] === undefined) {
            console.log(`Vertex "${from}" not found!`);
            return false;
        }

        // Find and update the edge
        for (let i = 0; i < this.adjacencyList[from].length; i++) {
            if (this.adjacencyList[from][i].vertex === to) {
                const oldWeight = this.adjacencyList[from][i].weight;
                this.adjacencyList[from][i].weight = newWeight;

                // Update reverse edge if undirected
                if (!this.directed) {
                    for (let j = 0; j < this.adjacencyList[to].length; j++) {
                        if (this.adjacencyList[to][j].vertex === from) {
                            this.adjacencyList[to][j].weight = newWeight;
                            break;
                        }
                    }
                }

                console.log(`Updated edge ${from} -> ${to}: weight ${oldWeight} → ${newWeight}`);
                return true;
            }
        }

        console.log(`Edge ${from} -> ${to} not found!`);
        return false;
    }

    // ============ DELETE ============
    // type: 'vertex' or 'edge'
    delete(type, ...args) {
        // Delete vertex
        if (type === 'vertex') {
            const vertex = args[0];

            if (this.adjacencyList[vertex] === undefined) {
                console.log(`Vertex "${vertex}" not found!`);
                return false;
            }

            // Remove all edges to this vertex
            const vertices = Object.keys(this.adjacencyList);
            for (let i = 0; i < vertices.length; i++) {
                const v = vertices[i];
                const edges = this.adjacencyList[v];

                for (let j = edges.length - 1; j >= 0; j--) {
                    if (edges[j].vertex === vertex) {
                        edges.splice(j, 1);
                        this.edgeCount--;
                    }
                }
            }

            // Remove the vertex itself
            delete this.adjacencyList[vertex];
            this.vertexCount--;
            console.log(`Deleted vertex "${vertex}"`);
            return true;
        }

        // Delete edge
        if (type === 'edge') {
            const from = args[0];
            const to = args[1];

            if (this.adjacencyList[from] === undefined) {
                console.log(`Vertex "${from}" not found!`);
                return false;
            }

            // Find and remove the edge
            for (let i = 0; i < this.adjacencyList[from].length; i++) {
                if (this.adjacencyList[from][i].vertex === to) {
                    this.adjacencyList[from].splice(i, 1);
                    this.edgeCount--;

                    // Remove reverse edge if undirected
                    if (!this.directed) {
                        for (let j = 0; j < this.adjacencyList[to].length; j++) {
                            if (this.adjacencyList[to][j].vertex === from) {
                                this.adjacencyList[to].splice(j, 1);
                                break;
                            }
                        }
                    }

                    console.log(`Deleted edge ${from} -> ${to}`);
                    return true;
                }
            }

            console.log(`Edge ${from} -> ${to} not found!`);
            return false;
        }

        // Clear all
        if (type === 'all') {
            this.adjacencyList = {};
            this.vertexCount = 0;
            this.edgeCount = 0;
            console.log("Deleted all vertices and edges!");
            return true;
        }

        console.log("Invalid type! Use 'vertex', 'edge', or 'all'");
        return false;
    }
}

// ============ DEMO / TESTING ============

console.log("========== GRAPH (UNDIRECTED) CRUD OPERATIONS ==========\n");

const graph = new Graph(false); // Undirected

// CREATE
console.log("--- CREATE ---");
graph.create('vertex', 'A');
graph.create('vertex', 'B');
graph.create('vertex', 'C');
graph.create('vertex', 'D');

graph.create('edge', 'A', 'B', 5);
graph.create('edge', 'A', 'C', 3);
graph.create('edge', 'B', 'D', 2);
graph.create('edge', 'C', 'D', 4);

console.log("\nGraph structure:");
console.log(graph.read('all'));
console.log(`Vertices: ${graph.vertexCount}, Edges: ${graph.edgeCount}`);

// READ
console.log("\n--- READ ---");
console.log("Vertex 'A' exists:", graph.read('vertex', 'A'));
console.log("Vertex 'Z' exists:", graph.read('vertex', 'Z'));
console.log("Neighbors of A:", graph.read('neighbors', 'A'));
console.log("Neighbors of D:", graph.read('neighbors', 'D'));
console.log("Edge A-B exists:", graph.read('edge', 'A', 'B'));
console.log("Edge A-D exists:", graph.read('edge', 'A', 'D'));

// UPDATE
console.log("\n--- UPDATE ---");
graph.update('A', 'B', 10);
console.log("Graph after update:");
console.log(graph.read('all'));

// DELETE
console.log("\n--- DELETE ---");
graph.delete('edge', 'C', 'D');
console.log("After deleting edge C-D:");
console.log(graph.read('all'));

graph.delete('vertex', 'B');
console.log("\nAfter deleting vertex B:");
console.log(graph.read('all'));

console.log("\n--- Final State ---");
console.log("Graph:");
console.log(graph.read('all'));
console.log(`Vertices: ${graph.vertexCount}, Edges: ${graph.edgeCount}`);
