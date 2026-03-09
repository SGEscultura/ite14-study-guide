import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Book, Code, Zap, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const InteractiveStudyGuide = () => {
  const [activeLesson, setActiveLesson] = useState(0);
  const [expandedSection, setExpandedSection] = useState({});
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showResults, setShowResults] = useState({});

  const toggleSection = (sectionId) => {
    setExpandedSection(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const handleQuizAnswer = (quizId, answer) => {
    setQuizAnswers(prev => ({
      ...prev,
      [quizId]: answer
    }));
  };

  const toggleQuizResult = (quizId) => {
    setShowResults(prev => ({
      ...prev,
      [quizId]: !prev[quizId]
    }));
  };

  const lessons = [
    {
      id: 1,
      title: "Fundamentals of Data Structures & Linear ADTs",
      icon: "📚",
      sections: [
        {
          id: "1-1",
          title: "What is a Data Structure?",
          content: `A data structure is a specialized format for organizing, managing, and storing data in a way that enables efficient access and modification. Think of it as a container with specific rules about how data is arranged.`,
          details: `
            Examples in real life:
            • A library catalog system is a data structure for books
            • A phone contacts list is a data structure for phone numbers
            • A grocery store's shelf arrangement is a data structure for products
            
            Why it matters: Different data structures are optimized for different operations. Some are fast at searching but slow at insertion, while others do the opposite.
          `,
          example: {
            title: "Example: Storing Quiz Scores",
            bad: `int score1 = 85;
int score2 = 90;
int score3 = 78;
// Hard to manage 100+ scores!`,
            good: `int scores[100];  // Much better!
// or use a linked list for flexibility`
          }
        },
        {
          id: "1-2",
          title: "Abstract Data Type (ADT)",
          content: `An ADT specifies WHAT operations a data structure should support, but NOT HOW to implement them. It's like a contract or interface.`,
          details: `
            Think of it this way:
            • ADT = the menu at a restaurant (what can be done)
            • Implementation = the kitchen (how it's actually made)
            
            Common ADTs:
            • List ADT: operations like insert, delete, search
            • Stack ADT: push, pop, peek operations
            • Queue ADT: enqueue, dequeue operations
            • Priority Queue ADT: priority-based removal
            
            The same ADT can have multiple implementations!
            Example: A Stack ADT can be implemented using:
            - An array
            - A linked list
            - A vector
          `
        },
        {
          id: "1-3",
          title: "Linear vs Nonlinear",
          content: `Linear structures arrange elements in a sequence (one after another), while nonlinear structures have branching or network connections.`,
          details: `
            LINEAR STRUCTURES:
            • Array: [10] [20] [30] [40]
            • Linked List: 10 → 20 → 30 → 40 → NULL
            • Stack: Last In, First Out
            • Queue: First In, First Out
            
            NONLINEAR STRUCTURES:
            • Tree:        root
                          /    \\
                        left  right
            • Graph: nodes connected in complex ways
            
            When to use linear:
            - When data follows a natural sequence
            - When order matters significantly
            
            When to use nonlinear:
            - When data has hierarchical relationships
            - When you need multiple connections per element
          `
        },
        {
          id: "1-4",
          title: "Static vs Dynamic",
          content: `Static structures have a fixed size (known at compile time), while dynamic structures can grow or shrink during program execution.`,
          details: `
            STATIC:
            int arr[10];  // Size is always 10
            • Fast allocation (on stack)
            • Size cannot change
            • Good for known, fixed data sizes
            
            DYNAMIC:
            int *arr = malloc(n * sizeof(int));  // Size set at runtime
            • Size can change
            • Allocated on heap
            • Requires manual memory management (free)
            • Good for unknown or changing sizes
            
            Example use case:
            • Reading a file where size is unknown → use dynamic
            • Fixed class roster of 40 students → use static
          `
        },
        {
          id: "1-5",
          title: "Arrays Explained",
          content: `Arrays are the most basic data structure: a collection of elements of the same type stored in contiguous memory locations.`,
          details: `
            KEY PROPERTIES:
            • All elements must be the same type
            • Elements are stored next to each other in memory
            • Access by index is very fast (O(1))
            • Cannot easily insert/delete in the middle
            
            Memory layout:
            int arr[5] = {10, 20, 30, 40, 50};
            
            Address:  1000  1004  1008  1012  1016
            Data:     [10]  [20]  [30]  [40]  [50]
            Index:     0     1     2     3     4
            
            Accessing arr[2] means: go to address 1000 + (2 × 4 bytes) = 1008
          `,
          example: {
            title: "Array Example",
            code: `int scores[5] = {85, 90, 78, 88, 92};
printf("First score: %d\\n", scores[0]);    // 85
printf("Third score: %d\\n", scores[2]);    // 78

// Modifying elements
scores[1] = 95;  // Changed 90 to 95

// This would be an ERROR:
scores[5] = 100;  // Out of bounds!`
          }
        },
        {
          id: "1-6",
          title: "Zero-Based Indexing",
          content: `In C, array indexing starts at 0, not 1. For an array of size n, valid indices are 0 through n-1.`,
          details: `
            This confuses many beginners!
            
            int arr[5];  means the array has 5 elements
            Valid indices: 0, 1, 2, 3, 4
            
            If you use arr[5], you're accessing memory OUTSIDE the array!
            This is called "buffer overflow" and causes crashes or security issues.
            
            Quick rule: For arr[n], the last valid index is n-1
          `,
          example: {
            title: "Indexing Example",
            code: `int a[10];  // Create array of size 10
// Valid indices: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9
a[0] = 100;   // First element
a[9] = 200;   // Last element
a[10] = 300;  // ERROR! Out of bounds`
          }
        }
      ]
    },
    {
      id: 2,
      title: "Dynamic Memory & Structures",
      icon: "⚙️",
      sections: [
        {
          id: "2-1",
          title: "Why Dynamic Memory?",
          content: `Sometimes you don't know how much memory you need until the program is running. Dynamic memory lets you request memory at runtime.`,
          details: `
            STATIC APPROACH (problem):
            int arr[1000];  // Always allocates 1000 spaces
            // Wastes memory if you only need 10
            // Crashes if you need 1001
            
            DYNAMIC APPROACH (solution):
            int n;
            scanf("%d", &n);  // Ask user how many
            int *arr = malloc(n * sizeof(int));  // Allocate exactly what's needed
            
            Real-world example:
            • Reading a file of unknown size
            • Processing user input with unknown quantity
            • Creating flexible data structures like linked lists
          `
        },
        {
          id: "2-2",
          title: "malloc() - Memory Allocation",
          content: `malloc() allocates a block of memory and returns a pointer to the beginning of that block.`,
          details: `
            Syntax:
            ptr = (dataType*) malloc(number_of_elements * sizeof(dataType));
            
            Breaking it down:
            • malloc() asks the OS for memory
            • number_of_elements * sizeof(dataType) = total bytes needed
            • (dataType*) = cast the pointer to correct type
            • ptr = stores the address of allocated memory
            
            Example:
            int *arr = (int*) malloc(5 * sizeof(int));
            // This allocates: 5 elements × 4 bytes/int = 20 bytes
            // arr now points to the start of those 20 bytes
            
            IMPORTANT: malloc() returns NULL if allocation fails!
            if (arr == NULL) {
              printf("Memory allocation failed!\\n");
              return;
            }
          `,
          example: {
            title: "malloc() Example",
            code: `// Allocate space for 10 integers
int *arr = (int*) malloc(10 * sizeof(int));

if (arr == NULL) {
  printf("Failed to allocate memory!\\n");
  return 1;
}

// Now we can use it
arr[0] = 100;
arr[1] = 200;
// ... use the array ...`
          }
        },
        {
          id: "2-3",
          title: "free() - Deallocate Memory",
          content: `When you're done with dynamically allocated memory, you must free() it to return the memory to the system.`,
          details: `
            Why free() matters:
            • Memory is a LIMITED resource
            • If you allocate and never free, memory "leaks"
            • Eventually your program runs out of memory and crashes
            
            Pattern (VERY IMPORTANT):
            1. malloc() - get memory
            2. use it - work with the data
            3. free() - give back memory
            
            Example of a memory leak:
            while (true) {
              int *p = malloc(sizeof(int));
              // ... do something ...
              // FORGOT free(p);  ← MEMORY LEAK!
              // Loop repeats, allocates more, never frees
              // Eventually crash: "out of memory"
            }
            
            Correct version:
            while (true) {
              int *p = malloc(sizeof(int));
              // ... do something ...
              free(p);  // ✓ Properly cleaned up
            }
          `,
          example: {
            title: "malloc/free Example",
            code: `// Allocate
int *arr = (int*) malloc(5 * sizeof(int));

// Use
for (int i = 0; i < 5; i++) {
  arr[i] = i * 10;
}

// Free when done
free(arr);
arr = NULL;  // Good practice: set to NULL after freeing`
          }
        },
        {
          id: "2-4",
          title: "Structures in C",
          content: `A structure groups related data of different types under one name, like creating a custom data type.`,
          details: `
            Why structures?
            • Instead of: int id1, id2, id3; float gpa1, gpa2, gpa3;
            • Use: struct Student { int id; float gpa; };
            
            Benefits:
            • Keeps related data together
            • Makes code more readable
            • Allows passing multiple related values easily
            • Can create arrays of structures
            
            Example - Student record:
            struct Student {
              int id;           // Student ID
              char name[50];    // Student name
              float gpa;        // Grade point average
              int year;         // Year (1-4)
            };
            
            Now you can create: struct Student student1;
            And access: student1.id = 12345;
          `,
          example: {
            title: "Structure Definition & Use",
            code: `struct Student {
  int id;
  char name[50];
  float gpa;
};

// Create a student
struct Student s1;
s1.id = 001;
s1.gpa = 3.8;

// Array of students
struct Student class[40];
class[0].id = 101;
class[1].gpa = 3.5;`
          }
        },
        {
          id: "2-5",
          title: "Dot (.) vs Arrow (->) Operators",
          content: `Use . to access structure members directly, and -> to access through a pointer.`,
          details: `
            DOT OPERATOR (.):
            • Use when you have a structure variable directly
            • Syntax: variable.member
            
            Example:
            struct Student s;
            s.id = 101;         // Direct access with .
            
            ARROW OPERATOR (->):
            • Use when you have a pointer to a structure
            • Syntax: pointer->member
            • Equivalent to: (*pointer).member
            
            Example:
            struct Student *ptr = &s;  // Pointer to structure
            ptr->id = 101;      // Access with ->
            // Same as: (*ptr).id = 101;
            
            Why the difference?
            • . is for the actual structure
            • -> is for a pointer to the structure
            • They do the same thing, just different syntax
          `,
          example: {
            title: "Dot vs Arrow Example",
            code: `struct Point {
  int x;
  int y;
};

// Direct variable - use .
struct Point p;
p.x = 10;        // Dot operator
p.y = 20;

// Pointer - use ->
struct Point *ptr = &p;
ptr->x = 30;     // Arrow operator
ptr->y = 40;
// Same as: (*ptr).x = 30;`
          }
        }
      ]
    },
    {
      id: 3,
      title: "Linked Lists",
      icon: "🔗",
      sections: [
        {
          id: "3-1",
          title: "Linked List Basics",
          content: `A linked list is a dynamic data structure made of nodes connected by pointers. Each node contains data and a link to the next node.`,
          details: `
            WHY LINKED LISTS?
            Problem with arrays:
            • Fixed size
            • Insertion/deletion in middle is expensive (O(n))
            
            Solution - Linked List:
            • Dynamic size (grows/shrinks)
            • Fast insertion/deletion if you have a pointer
            
            STRUCTURE:
            Node = [Data | Pointer to Next Node]
            
            Visual:
            head → [10|•]→ [20|•]→ [30|•]→ [NULL]
                    node1   node2   node3
            
            Advantages:
            ✓ Dynamic size
            ✓ Fast insertion/deletion
            ✗ Slower search (must traverse)
            ✗ More memory (extra pointers)
          `,
          example: {
            title: "Node Structure",
            code: `// Basic node for linked list
struct Node {
  int data;           // The actual data
  struct Node *next;  // Pointer to next node
};

// Create a node
struct Node *n1 = malloc(sizeof(struct Node));
n1->data = 10;
n1->next = NULL;`
          }
        },
        {
          id: "3-2",
          title: "Singly Linked List",
          content: `In a singly linked list, each node points only to the next node. You can only traverse in one direction.`,
          details: `
            STRUCTURE:
            head → [10|•] → [20|•] → [30|•] → [NULL]
            
            KEY POINTS:
            • Last node's next pointer is NULL
            • Head pointer points to first node
            • To access a node, you must traverse from head
            
            TRAVERSAL:
            struct Node *current = head;
            while (current != NULL) {
              printf("%d ", current->data);
              current = current->next;  // Move to next
            }
            
            INSERTION AT HEAD:
            newNode->next = head;
            head = newNode;
            
            This is O(1) - very fast!
          `,
          example: {
            title: "Singly Linked List Traversal",
            code: `// Print all elements
struct Node *current = head;
while (current != NULL) {
  printf("%d ", current->data);
  current = current->next;
}

// Insert at beginning
struct Node *newNode = malloc(sizeof(struct Node));
newNode->data = 5;
newNode->next = head;
head = newNode;`
          }
        },
        {
          id: "3-3",
          title: "Deleting a Node (Singly)",
          content: `To delete a node, you must reconnect the links before freeing the node.`,
          details: `
            CRITICAL PATTERN:
            1. Update links first
            2. Free the node after
            
            WHY ORDER MATTERS:
            Wrong (will crash):
            free(current);           // Delete the node
            prev->next = current->next;  // ERROR! current is gone!
            
            Correct:
            prev->next = current->next;  // Update link first
            free(current);               // Then delete
            
            EXAMPLE - Delete node with data 20:
            Before: 10 → 20 → 30 → NULL
            1. prev = node with 10
            2. prev->next = 30  (skip node 20)
            3. free(node 20)
            After: 10 → 30 → NULL
          `,
          example: {
            title: "Node Deletion Example",
            code: `// Find and delete node with data 20
struct Node *prev = head;
struct Node *current = head->next;

while (current != NULL) {
  if (current->data == 20) {
    prev->next = current->next;  // Reconnect
    free(current);               // Free
    break;
  }
  prev = current;
  current = current->next;
}`
          }
        },
        {
          id: "3-4",
          title: "Doubly Linked List",
          content: `Each node has TWO pointers: one to next, one to previous. This allows traversal in both directions.`,
          details: `
            STRUCTURE:
            struct Node {
              int data;
              struct Node *prev;  // NEW: pointer to previous
              struct Node *next;
            };
            
            VISUAL:
            NULL ← [10|•|•] ↔ [20|•|•] ↔ [30|•|•] → NULL
                     node1      node2      node3
            
            ADVANTAGES:
            ✓ Can traverse backwards
            ✓ Easier deletion (can find previous without searching)
            ✓ Can move forward or backward
            
            DELETION (easier than singly):
            Before: NULL ← 10 ↔ 20 ↔ 30 → NULL
            Delete 20:
            current->prev->next = current->next;
            current->next->prev = current->prev;
            free(current);
            After: NULL ← 10 ↔ 30 → NULL
            
            Note: Must be careful with NULL pointers at ends!
          `,
          example: {
            title: "Doubly Linked List Node",
            code: `struct Node {
  int data;
  struct Node *prev;
  struct Node *next;
};

// Traversal forward
struct Node *c = head;
while (c != NULL) {
  printf("%d ", c->data);
  c = c->next;
}

// Traversal backward
c = tail;
while (c != NULL) {
  printf("%d ", c->data);
  c = c->prev;
}`
          }
        },
        {
          id: "3-5",
          title: "Circular Linked List",
          content: `The last node points back to the head, forming a circle. There is no NULL at the end!`,
          details: `
            STRUCTURE:
            head → [10|•] → [20|•] → [30|•]
                ↑__________________________|
            
            KEY DIFFERENCE FROM SINGLY:
            • Last node->next = head (not NULL)
            • Stop condition: current->next == head (not NULL)
            
            TRAVERSAL:
            struct Node *current = head;
            do {
              printf("%d ", current->data);
              current = current->next;
            } while (current != head);  // Stop when back at head
            
            ADVANTAGES:
            ✓ No NULL pointer at end
            ✓ Can reach any node from any node
            ✓ Good for round-robin algorithms
            
            DELETION of last node:
            prev->next = head;  // Link last to head
            free(current);
          `,
          example: {
            title: "Circular List Traversal",
            code: `// Traverse circular list
struct Node *current = head;
do {
  printf("%d ", current->data);
  current = current->next;
} while (current != head);

// Insert at beginning
newNode->next = head;
if (head != NULL) {
  tail->next = newNode;  // Update last node
}
head = newNode;`
          }
        }
      ]
    },
    {
      id: 4,
      title: "Stacks",
      icon: "📚",
      sections: [
        {
          id: "4-1",
          title: "Stack Basics - LIFO",
          content: `A Stack is a Last-In-First-Out (LIFO) data structure. The last element you add is the first one you remove.`,
          details: `
            Real-world analogy:
            • Browser back button: visit A → B → C, then back goes C → B → A
            • Stack of plates: put plate on top, take plate from top
            • Function call stack: function calls stack up, return exits the top
            
            STRUCTURE:
            Push 5:  [5]
            Push 8:  [8]
                     [5]
            Push 12: [12]
                     [8]
                     [5]
            
            Pop:     [8]      (12 removed)
                     [5]
            
            KEY OPERATIONS:
            • PUSH: add to top
            • POP: remove from top
            • PEEK/TOP: look at top without removing
            • isEmpty: check if empty
          `,
          example: {
            title: "Stack Behavior Example",
            code: `Stack s;
push(s, 5);   // Stack: [5]
push(s, 8);   // Stack: [8, 5]
push(s, 12);  // Stack: [12, 8, 5]

int x = pop(s);   // x = 12, Stack: [8, 5]
int y = pop(s);   // y = 8,  Stack: [5]
int z = peek(s);  // z = 5,  Stack: [5] (no change)`
          }
        },
        {
          id: "4-2",
          title: "Array-Based Stack",
          content: `Implement a stack using an array and a 'top' variable to track the top position.`,
          details: `
            APPROACH:
            • Use an array of fixed size
            • Use variable 'top' to track where top element is
            • top = -1 means empty
            • Increment top on push, decrement on pop
            
            VISUAL:
            Array:  [val0|val1|val2|val3|...|empty|...]
            Index:   0    1    2    3         top
            
            When top = 2:
            [5|8|12|???|...]
             0 1 2  3  (top points to 2)
            
            OPERATIONS:
            Push value 20:
              top++;
              stack[top] = 20;
            
            Pop (get 20 and remove):
              value = stack[top];
              top--;
            
            Peek (see top without removing):
              value = stack[top];
            
            isEmpty:
              if (top == -1) → empty
          `,
          example: {
            title: "Array Stack Implementation",
            code: `#define MAX 100
int stack[MAX];
int top = -1;  // Initially empty

// Push
void push(int value) {
  if (top < MAX - 1) {
    top++;
    stack[top] = value;
  }
}

// Pop
int pop() {
  if (top >= 0) {
    int value = stack[top];
    top--;
    return value;
  }
  return -1;  // Error
}

// Peek
int peek() {
  if (top >= 0) return stack[top];
  return -1;
}`
          }
        },
        {
          id: "4-3",
          title: "Linked List Stack",
          content: `Implement a stack using nodes. Each push creates a new node; each pop removes the top node.`,
          details: `
            APPROACH:
            • top pointer points to first node
            • New nodes are added at the top
            • Nodes are removed from the top
            
            Push:
            newNode->next = top;
            top = newNode;
            
            This is like inserting at head of linked list!
            
            Pop:
            value = top->data;
            struct Node *temp = top;
            top = top->next;
            free(temp);
            
            ADVANTAGES over array:
            ✓ No fixed size limit
            ✓ No empty array slots
            ✗ More memory (pointers)
            ✗ Slightly slower
          `,
          example: {
            title: "Linked List Stack",
            code: `struct Node {
  int data;
  struct Node *next;
};

struct Node *top = NULL;

// Push
void push(int value) {
  struct Node *newNode = malloc(sizeof(struct Node));
  newNode->data = value;
  newNode->next = top;
  top = newNode;
}

// Pop
int pop() {
  if (top != NULL) {
    int value = top->data;
    struct Node *temp = top;
    top = top->next;
    free(temp);
    return value;
  }
  return -1;
}`
          }
        }
      ]
    },
    {
      id: 5,
      title: "Queues",
      icon: "🚶",
      sections: [
        {
          id: "5-1",
          title: "Queue Basics - FIFO",
          content: `A Queue is a First-In-First-Out (FIFO) data structure. The first element you add is the first one you remove.`,
          details: `
            Real-world analogy:
            • Line at a store: first person in line is first to be served
            • Print queue: first document sent to printer prints first
            • Traffic: first car at red light moves first
            
            STRUCTURE:
                front                rear
                  ↓                   ↓
            [person1] [person2] [person3]
            
            Enqueue (add): person4 joins at rear
                front                rear
                  ↓                    ↓
            [person1] [person2] [person3] [person4]
            
            Dequeue (remove): person1 leaves from front
                        front        rear
                          ↓            ↓
                [person2] [person3] [person4]
            
            KEY OPERATIONS:
            • ENQUEUE: add to rear
            • DEQUEUE: remove from front
            • PEEK/FRONT: look at front without removing
            • isEmpty: check if empty
          `,
          example: {
            title: "Queue Behavior Example",
            code: `Queue q;
enqueue(q, 10);   // Queue: [10]
enqueue(q, 20);   // Queue: [10, 20]
enqueue(q, 30);   // Queue: [10, 20, 30]

int x = dequeue(q);  // x = 10, Queue: [20, 30]
int y = dequeue(q);  // y = 20, Queue: [30]
int z = peek(q);     // z = 30, Queue: [30]`
          }
        },
        {
          id: "5-2",
          title: "Linked List Queue",
          content: `A queue uses TWO pointers: 'front' for dequeue operations and 'rear' for enqueue operations.`,
          details: `
            WHY TWO POINTERS?
            • front: where we remove (dequeue)
            • rear: where we add (enqueue)
            
            This allows both operations to be O(1)!
            
            ENQUEUE (add to rear):
            newNode->next = NULL;
            if (rear != NULL) {
              rear->next = newNode;
            } else {
              front = newNode;  // First element
            }
            rear = newNode;
            
            DEQUEUE (remove from front):
            value = front->data;
            struct Node *temp = front;
            front = front->next;
            free(temp);
            if (front == NULL) rear = NULL;  // Queue is empty
            
            VISUAL:
            front                           rear
              ↓                               ↓
            [10|•] → [20|•] → [30|•] → NULL
            
            After dequeue:
                      front              rear
                        ↓                  ↓
                     [20|•] → [30|•] → NULL
          `,
          example: {
            title: "Queue with Linked List",
            code: `struct Node {
  int data;
  struct Node *next;
};

struct Node *front = NULL;
struct Node *rear = NULL;

// Enqueue
void enqueue(int value) {
  struct Node *newNode = malloc(sizeof(struct Node));
  newNode->data = value;
  newNode->next = NULL;
  
  if (rear != NULL) {
    rear->next = newNode;
  } else {
    front = newNode;  // First node
  }
  rear = newNode;
}

// Dequeue
int dequeue() {
  if (front != NULL) {
    int value = front->data;
    struct Node *temp = front;
    front = front->next;
    if (front == NULL) rear = NULL;
    free(temp);
    return value;
  }
  return -1;
}`
          }
        }
      ]
    },
    {
      id: 6,
      title: "Study Tips & Practice",
      icon: "🎯",
      sections: [
        {
          id: "6-1",
          title: "Tracing Code - Step by Step",
          content: `To trace code means to follow each line and track how variables change. This is crucial for exam questions!`,
          details: `
            TRACING STRATEGY:
            1. Read declarations first - what variables exist?
            2. Follow each line in order
            3. Keep a table of variable values
            4. Update values as code runs
            5. Record any output (printf)
            
            EXAMPLE:
            int stack[5];
            int top = -1;
            int value;
            
            top++;              // top = 0
            stack[top] = 10;    // stack[0] = 10
            top++;              // top = 1
            stack[top] = 20;    // stack[1] = 20
            value = stack[top]; // value = 20
            top--;              // top = 0
            printf("%d", value); // Prints: 20
            
            Variable table after execution:
            | Variable | Value |
            | -------- | ----- |
            | top      | 0     |
            | value    | 20    |
            | stack[0] | 10    |
            | stack[1] | 20    |
          `,
          example: {
            title: "Trace This Code",
            code: `int stack[3];
int top = -1;

// Push phase
top++;
stack[top] = 5;      // What is top? What is stack[top]?

top++;
stack[top] = 8;      // What is top? What is stack[top]?

// Pop phase
int x = stack[top];  // What is x?
top--;               // What is top?

int y = stack[top];  // What is y?

// Output
printf("%d %d", x, y);  // What prints?
            
// Answer: top=0, x=8, y=5, prints "8 5"`
          }
        },
        {
          id: "6-2",
          title: "Common Exam Patterns",
          content: `These are the types of questions that frequently appear on exams.`,
          details: `
            TYPE 1: TRACING
            "What is the output?" - Follow the code line by line
            
            TYPE 2: CODE COMPLETION
            "Fill in the missing lines"
            Common patterns:
            • Inserting a node: newNode->next = head; head = newNode;
            • Deleting: prev->next = curr->next; free(curr);
            • Stack push: top++; stack[top] = value;
            • Queue dequeue: temp = front; front = front->next; free(temp);
            
            TYPE 3: ALGORITHM WRITING
            "Write the steps to..." - Explain logic without full C code
            Example: "Write steps to delete all nodes in a singly linked list"
            1. Start at head
            2. While head is not NULL:
              a. Save the next node
              b. Free the current head
              c. Move head to next node
            
            TYPE 4: ERROR IDENTIFICATION
            "Find the bug" - Spot the mistake
            Common mistakes:
            • Memory leak: malloc but no free
            • Wrong operator: using . instead of ->
            • Dangling pointer: using ptr after free
            • Off-by-one: using index n instead of n-1
            
            TYPE 5: COMPARISON
            "Why use linked list over array?"
            • Array: fast search, slow insertion
            • Linked list: slow search, fast insertion
          `,
          example: {
            title: "Bug Finding Example",
            code: `// BUGGY CODE - Can you spot the errors?

struct Node {
  int data;
  struct Node *next;
};

// Bug 1: Using . instead of ->
struct Node *head = malloc(sizeof(struct Node));
head.next = NULL;  // ERROR! head is a pointer, should be ->

// Bug 2: Memory leak
while (true) {
  int *x = malloc(sizeof(int));
  *x = 5;
  // Never called free(x);  ← MEMORY LEAK!
}

// Bug 3: Access after free
int *p = malloc(sizeof(int));
*p = 10;
free(p);
printf("%d", *p);  // ERROR! Using freed memory`
          }
        },
        {
          id: "6-3",
          title: "Memory Management Checklist",
          content: `Master these patterns to avoid memory errors.`,
          details: `
            FOR EVERY malloc(), YOU MUST free():
            ✓ malloc → use → free
            ✓ Every dynamic allocation should have cleanup
            
            PATTERN 1: Simple allocation
            int *arr = malloc(n * sizeof(int));
            // ... use arr ...
            free(arr);
            arr = NULL;  // Good practice
            
            PATTERN 2: Node creation and deletion
            struct Node *temp = malloc(sizeof(struct Node));
            temp->data = value;
            temp->next = NULL;
            // ... use temp ...
            free(temp);
            
            PATTERN 3: Linked list deletion (CRITICAL)
            // WRONG: free first, then access
            free(current);
            prev->next = current->next;  // ERROR!
            
            // CORRECT: relink first, then free
            prev->next = current->next;
            free(current);
            
            CHECKS BEFORE FREE:
            • Is the pointer NULL? (might already be freed)
            • Will you access this memory again?
            • Are you in a loop? (free in loop or after loop?)
            
            PRACTICE:
            When you write code with malloc, immediately write the free below it.
            malloc(...);
            // code
            free(...);
          `,
          example: {
            title: "Memory Management Example",
            code: `// CORRECT Memory Management Pattern

// 1. Allocate
struct Student *s = malloc(sizeof(struct Student));
if (s == NULL) {
  printf("Allocation failed!");
  return;
}

// 2. Initialize
s->id = 101;
strcpy(s->name, "Alice");

// 3. Use
printf("%s: %d", s->name, s->id);

// 4. Free (ALWAYS!)
free(s);
s = NULL;  // Prevent accidental reuse`
          }
        }
      ]
    }
  ];

  const quizzes = [
    {
      id: "quiz1",
      lessonId: 1,
      question: "What is the valid index range for int arr[10]?",
      options: ["0-10", "1-10", "0-9", "1-9"],
      correct: 2,
      explanation: "Arrays use zero-based indexing. For size 10, valid indices are 0 through 9."
    },
    {
      id: "quiz2",
      lessonId: 1,
      question: "What is the difference between ADT and implementation?",
      options: [
        "ADT is what it does; implementation is how it's built",
        "They are the same thing",
        "ADT is faster than implementation",
        "Implementation always uses arrays"
      ],
      correct: 0,
      explanation: "ADT (Abstract Data Type) describes operations like push/pop without specifying whether to use arrays or linked lists. Implementation is the actual code."
    },
    {
      id: "quiz3",
      lessonId: 2,
      question: "What must you call after using malloc()?",
      options: ["continue()", "free()", "delete()", "end()"],
      correct: 1,
      explanation: "free() releases the memory allocated by malloc(). Without it, you have a memory leak."
    },
    {
      id: "quiz4",
      lessonId: 3,
      question: "What pointer does the last node of a circular linked list point to?",
      options: ["NULL", "head", "itself", "undefined"],
      correct: 1,
      explanation: "In a circular singly linked list, the last node's next pointer points back to the head, forming a circle."
    },
    {
      id: "quiz5",
      lessonId: 4,
      question: "In a stack, which element is removed first?",
      options: [
        "The oldest element",
        "The newest element",
        "The smallest element",
        "Random element"
      ],
      correct: 1,
      explanation: "LIFO (Last In, First Out) means the most recently added element is removed first."
    },
    {
      id: "quiz6",
      lessonId: 5,
      question: "In a queue, which end do you add elements to?",
      options: ["front", "rear", "middle", "either end"],
      correct: 1,
      explanation: "You enqueue (add) at the rear and dequeue (remove) from the front."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-4 md:p-8">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inconsolata:wght@400;700&family=Poppins:wght@300;400;600;700&display=swap');
        
        * { font-family: 'Poppins', sans-serif; }
        
        .code-block {
          font-family: 'Inconsolata', monospace;
          background: rgba(0, 0, 0, 0.4);
          border-left: 4px solid #a78bfa;
          padding: 1rem;
          border-radius: 0.5rem;
          overflow-x: auto;
          font-size: 0.85rem;
          line-height: 1.6;
        }
        
        .lesson-btn {
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .lesson-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.5s;
        }
        
        .lesson-btn:hover::before {
          left: 100%;
        }
        
        .lesson-btn.active {
          background: linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%);
          transform: translateX(8px);
        }
        
        .section-expand {
          animation: slideDown 0.3s ease-out;
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .pulse-correct {
          animation: pulse 0.5s ease;
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        .quiz-card {
          backdrop-filter: blur(10px);
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(167, 139, 250, 0.3);
        }
        
        .option-btn {
          transition: all 0.2s ease;
        }
        
        .option-btn:hover {
          transform: translateX(4px);
        }
      `}</style>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            ITE 14 Interactive Study Guide
          </h1>
          <p className="text-purple-300 text-lg">Data Structures & Algorithms Midterm Exam</p>
          <div className="flex justify-center gap-3 mt-4">
            <span className="px-3 py-1 bg-purple-500/30 rounded-full text-sm">12 Lessons</span>
            <span className="px-3 py-1 bg-blue-500/30 rounded-full text-sm">6 Quizzes</span>
            <span className="px-3 py-1 bg-pink-500/30 rounded-full text-sm">Code Examples</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Lessons */}
          <div className="lg:col-span-1">
            <div className="bg-black/30 rounded-xl p-4 backdrop-blur sticky top-4">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Book size={24} /> Lessons
              </h2>
              <div className="space-y-2">
                {lessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    onClick={() => setActiveLesson(lesson.id - 1)}
                    className={`lesson-btn w-full text-left p-3 rounded-lg transition-all ${
                      activeLesson === lesson.id - 1
                        ? 'active bg-purple-600'
                        : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="text-xl mb-1">{lesson.icon}</div>
                    <div className="text-sm font-semibold line-clamp-2">
                      {lesson.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Active Lesson Content */}
            <div className="bg-black/30 rounded-xl p-6 backdrop-blur">
              <div className="mb-6">
                <h2 className="text-3xl font-bold mb-2">
                  {lessons[activeLesson].icon} {lessons[activeLesson].title}
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-purple-400 to-pink-400 rounded"></div>
              </div>

              {/* Sections */}
              <div className="space-y-4">
                {lessons[activeLesson].sections.map((section) => (
                  <div
                    key={section.id}
                    className="border border-purple-500/30 rounded-lg overflow-hidden hover:border-purple-500/60 transition-all"
                  >
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full p-4 bg-purple-500/10 hover:bg-purple-500/20 flex items-center justify-between transition-all"
                    >
                      <h3 className="font-semibold text-lg text-left">{section.title}</h3>
                      {expandedSection[section.id] ? (
                        <ChevronDown size={20} />
                      ) : (
                        <ChevronRight size={20} />
                      )}
                    </button>

                    {expandedSection[section.id] && (
                      <div className="section-expand p-4 bg-black/20 space-y-4 border-t border-purple-500/30">
                        {/* Main Content */}
                        <div className="text-purple-200 leading-relaxed">
                          <p className="mb-4 text-lg font-medium text-white">
                            {section.content}
                          </p>
                        </div>

                        {/* Detailed Explanation */}
                        {section.details && (
                          <div className="bg-blue-500/10 border-l-4 border-blue-500 p-4 rounded">
                            <p className="text-blue-200 whitespace-pre-line font-mono text-sm leading-relaxed">
                              {section.details}
                            </p>
                          </div>
                        )}

                        {/* Code Example */}
                        {section.example && (
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Code size={18} className="text-pink-400" />
                              <h4 className="font-semibold text-pink-300">
                                {section.example.title}
                              </h4>
                            </div>
                            {section.example.bad && (
                              <div className="space-y-1">
                                <p className="text-sm text-red-400 font-semibold">❌ Poor Approach:</p>
                                <div className="code-block text-red-300">
                                  {section.example.bad}
                                </div>
                              </div>
                            )}
                            <div className="code-block text-green-300">
                              {section.example.code || section.example.good}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Quizzes Section */}
            <div className="bg-black/30 rounded-xl p-6 backdrop-blur">
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
                <Zap size={28} className="text-yellow-400" /> Quick Quizzes
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-yellow-400 to-orange-400 rounded mb-6"></div>

              <div className="space-y-4">
                {quizzes
                  .filter(q => q.lessonId === lessons[activeLesson].id)
                  .map((quiz) => (
                    <div key={quiz.id} className="quiz-card rounded-lg p-4">
                      <h3 className="font-semibold text-lg mb-4">{quiz.question}</h3>
                      <div className="space-y-2 mb-4">
                        {quiz.options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              handleQuizAnswer(quiz.id, idx);
                              toggleQuizResult(quiz.id);
                            }}
                            className={`option-btn w-full text-left p-3 rounded-lg transition-all ${
                              quizAnswers[quiz.id] === idx
                                ? idx === quiz.correct
                                  ? 'bg-green-500/40 border-2 border-green-400'
                                  : 'bg-red-500/40 border-2 border-red-400'
                                : 'bg-white/5 hover:bg-white/10 border border-white/10'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span>{option}</span>
                              {quizAnswers[quiz.id] === idx && (
                                <span>
                                  {idx === quiz.correct ? (
                                    <CheckCircle size={20} className="text-green-400" />
                                  ) : (
                                    <XCircle size={20} className="text-red-400" />
                                  )}
                                </span>
                              )}
                            </div>
                          </button>
                        ))}
                      </div>

                      {showResults[quiz.id] && quizAnswers[quiz.id] !== undefined && (
                        <div
                          className={`p-3 rounded-lg flex gap-3 ${
                            quizAnswers[quiz.id] === quiz.correct
                              ? 'bg-green-500/20 border border-green-500'
                              : 'bg-yellow-500/20 border border-yellow-500'
                          }`}
                        >
                          <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
                          <p className="text-sm leading-relaxed">
                            <strong>
                              {quizAnswers[quiz.id] === quiz.correct
                                ? '✓ Correct! '
                                : '⚠ Incorrect. '}
                            </strong>
                            {quiz.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>

            {/* Study Checklist */}
            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl p-6 backdrop-blur border border-green-500/30">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <CheckCircle size={28} className="text-green-400" />
                Study Checklist
              </h3>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                {[
                  "Define data structure and ADT",
                  "Distinguish linear and nonlinear structures",
                  "Identify valid array index ranges",
                  "Explain pointer expressions",
                  "Write dynamic allocation pattern",
                  "Explain why free() is necessary",
                  "Distinguish . and ->",
                  "Identify linked list end conditions",
                  "Understand doubly linked list advantages",
                  "Distinguish stack, queue, priority queue",
                  "Trace stack/queue operations",
                  "Apply deletion patterns",
                  "Identify syntax/logic/memory errors",
                  "Write step-by-step algorithms"
                ].map((item, idx) => (
                  <label key={idx} className="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-2 rounded transition-all">
                    <input type="checkbox" className="w-4 h-4 cursor-pointer" />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveStudyGuide;