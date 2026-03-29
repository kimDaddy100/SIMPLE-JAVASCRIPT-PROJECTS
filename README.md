# JavaScript Projects Collection

A collection of beginner-friendly JavaScript projects demonstrating core programming concepts including functions, control flow, user input handling, and data structures.

## Projects Overview

### 1. AREA.js

**Description:** Circle Area Calculator

A utility program that calculates the area of a circle based on user input.

**Features:**

- Accepts radius value from user input
- Validates that radius is not negative
- Calculates area using the formula: A = π × r²
- Displays the result with clear formatting

**How to Run:**

```bash
node AREA.js
```

**Usage Example:**

```
Calculating the area of a circle:
Enter the radius of the circle: 5
The radius of the circle is : 5 cm
The pi for the circle is: 3.14
The area of the circle is :  78.5
```

---

### 2. Basic Calculator.js

**Description:** Simple Arithmetic Calculator

A menu-driven calculator that performs basic mathematical operations on two numbers.

**Features:**

- Input validation for numeric values
- Supports four operations: addition, subtraction, multiplication, and division
- Division by zero error handling
- Displays calculation results clearly

**Supported Operations:**

- `+` Addition
- `-` Subtraction
- `*` Multiplication
- `/` Division

**How to Run:**

```bash
node "Basic Calculator.js"
```

**Usage Example:**

```
Enter Number One : 10
Enter Number Two : 5
Enter sign: +
10 + 5 = 15
```

---

### 3. Contact Management System.js

**Description:** Menu-Driven Contact Manager

A fully functional contact management application with CRUD operations for managing contacts.

**Features:**

- **Add Contact:** Add new contacts with name and email
- **Delete Contact:** Remove contacts by ID number
- **View Contacts:** Display all saved contacts
- **Search Contacts:** Find contacts by name (case-insensitive)
- **Persistent Session:** Contacts stored during program execution
- **Menu Navigation:** User-friendly menu interface

**How to Run:**

```bash
node "Contact Management System.js"
```

**Menu Options:**

1. Add a Contact
2. Delete a Contact
3. View Contacts
4. Search Contacts
5. Exit

**Usage Example:**

```
Contact Management Systems
1. Add a Contact
2. Delete a Contact
3. View Contacts
4. Search Contacts
5. Exit

Enter an operation(1-5): 1
Enter your Name: John Doe
Enter your email: john@example.com
Contact Added!
```

---

### 4. Simple Adventure Game.js

**Description:** Interactive Text-Based Adventure

An engaging text-based adventure game where player choices determine the story outcome.

**Features:**

- Interactive gameplay with branching storylines
- Multiple decision points affecting game progression
- Various game endings based on player choices
- Simple yes/no decision making
- Immersive narrative experience

**How to Run:**

```bash
node "Simple Adventure Game.js"
```

**Game Flow:**

- Player enters the maze and chooses a direction (left/right)
- Multiple decision branches lead to different outcomes
- Possible endings: Bridge crossing, park visit, robber encounter, cliff fall
- Final decisions determine victory or defeat

**Sample Choices:**

- Go left or right at the start
- Cross the bridge or retreat
- Walk to the park or stand still
- Fight robbers or run away

---

## Prerequisites

These projects require Node.js and the `prompt-sync` module for user input handling.

### Installation

1. **Install Node.js** (if not already installed)
   - Download from [nodejs.org](https://nodejs.org)

2. **Install dependencies:**
   ```bash
   npm install
   ```

This will install the `prompt-sync` module required by all projects.

---

## Project Structure

```
JAVASCRIPT/
├── AREA.js
├── Basic Calculator.js
├── Contact Management System.js
├── Simple Adventure Game.js
├── package.json
└── README.md
```

---

## Getting Started

1. Navigate to the JAVASCRIPT directory:

   ```bash
   cd JAVASCRIPT
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run any project:
   ```bash
   node "Project Name.js"
   ```

---

## Technologies Used

- **Language:** JavaScript (Node.js)
- **Runtime:** Node.js
- **Dependencies:** prompt-sync (for command-line input)

---

## Learning Concepts

These projects demonstrate:

- **Functions:** Modular code organization and reusability
- **Control Flow:** If statements, loops, and switch cases
- **Data Structures:** Arrays and objects
- **User Input:** Interactive command-line interfaces
- **String Operations:** Search and manipulation
- **Input Validation:** Error handling and validation
- **Logic Flow:** Game logic and decision trees

---

## Notes

- All projects run in the terminal/console
- Projects store data in memory during execution (not persistent across restarts)
- The `prompt-sync` module is required for user input functionality
- Projects are beginner-friendly and serve as learning examples

---

## Author

Created as JavaScript learning projects.

---

**Last Updated:** 2026
