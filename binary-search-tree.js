class Node {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

class BinarySearchTree {
  constructor(root = null) {
    this.root = root;
  }

  /** insert(val): insert a new node into the BST with value val.
   * Returns the tree. Uses iteration. */

  insert(val) {
    if (!this.root) {
      this.root = new Node(val);
      return this;
    }
    let current = this.root;
    let parent = null;
    while (current) {
      //assign parent to last non null node
      parent = current;
      if (val < current.val) {
        current = current.left;
      } else if (val > current.val) {
        current = current.right;
      } else {
        //value already exists, do not insert duplicates
        return this;
      }
    }
    if (val < parent.val) {
      parent.left = new Node(val);
    } else {
      parent.right = new Node(val);
    }
    return this;
  }

  /** insertRecursively(val): insert a new node into the BST with value val.
   * Returns the tree. Uses recursion. */

  insertRecursively(val) {
    this.root = this.insert_recursive(this.root, val);
    return this;
  }

  insert_recursive(root, val) {
    if (!root) {
      return new Node(val);
    }
    if (val < root.val) {
      root.left = this.insert_recursive(root.left, val);
    } else if (val > root.val) {
      root.right = this.insert_recursive(root.right, val);
    }
    return root;
  }

  /** find(val): search the tree for a node with value val.
   * return the node, if found; else undefined. Uses iteration. */

  find(val) {
    if (!this.root) {
      return undefined;
    }
    let curr = this.root;
    while (curr) {
      if (val < curr.val) {
        curr = curr.left;
      } else if (val > curr.val) {
        curr = curr.right;
      } else {
        return curr;
      }
    }
  }

  /** findRecursively(val): search the tree for a node with value val.
   * return the node, if found; else undefined. Uses recursion. */

  findRecursively(val) {
    return this.find_recursive(this.root, val);
  }

  find_recursive(root, val) {
    if (!root) {
      return undefined;
    }
    if (val < root.val) {
      return this.find_recursive(root.left, val);
    } else if (val > root.val) {
      return this.find_recursive(root.right, val);
    }
    return root;
  }

  /** dfsPreOrder(): Traverse the array using pre-order DFS.
   * Return an array of visited nodes. */

  dfsPreOrder() {
    const result = [];
    function traverse_preorder(node = this.root) {
      result.push(node.val);
      if (node.left) traverse_preorder(node.left);
      if (node.right) traverse_preorder(node.right);
    }
    traverse_preorder(this.root);
    return result;
  }


  /** dfsInOrder(): Traverse the array using in-order DFS.
   * Return an array of visited nodes. */

  dfsInOrder() {
    const result = [];
    function traverse_preorder(node = this.root) {
      if (node.left) traverse_preorder(node.left);
      result.push(node.val);
      if (node.right) traverse_preorder(node.right);
    }
    traverse_preorder(this.root);
    return result;
  }

  /** dfsPostOrder(): Traverse the array using post-order DFS.
   * Return an array of visited nodes. */

  dfsPostOrder() {
    const result = [];
    function traverse_preorder(node = this.root) {
      if (node.left) traverse_preorder(node.left);
      if (node.right) traverse_preorder(node.right);
      result.push(node.val);
    }
    traverse_preorder(this.root);
    return result;
  }

  /** bfs(): Traverse the array using BFS.
   * Return an array of visited nodes. */

  bfs() {
    if (!this.root) {
      return null;
    }
    const queue = [this.root];
    const result = [];
    while (queue.length) {
      let curr = queue.shift();
      if (curr.left) queue.push(curr.left);
      if (curr.right) queue.push(curr.right);
      result.push(curr.val);
    }
    return result;
  }

  /** Further Study!
   * remove(val): Removes a node in the BST with the value val.
   * Returns the removed node. */

  remove(val) {

  }

  /** Further Study!
   * isBalanced(): Returns true if the BST is balanced, false otherwise. */

  isBalanced() {

  }

  /** Further Study!
   * findSecondHighest(): Find the second highest value in the BST, if it exists.
   * Otherwise return undefined. */

  findSecondHighest() {

  }
}

module.exports = BinarySearchTree;
