Angular Todo App
A modern, Todo application built with Angular 21, showcasing best practices in component architecture, state management with Signals, and TypeScript.

Features
Core Functionality
    • Create Todos - Add new tasks with input validation 
    • View Todos - Display all todos with their completion status 
    • Toggle Completion - Mark todos as complete/incomplete 
    • Delete Todos - Remove tasks from the list 
    • Filter Todos - View All, Active, or Completed todos 
    • Real-time Statistics - Track total, active, and completed todos 
    
Technical Highlights
    • Built with Angular 21 and standalone components 
    • State management using Angular Signals 
    • Clean architecture with separation of concerns 
    • Type-safe with TypeScript interfaces 
    
Prerequisites
Before you begin, ensure you have the following installed:
    • Node.js (v18.19.0 or higher)
    • npm (comes with Node.js) 
    • Angular CLI (v21.x) 
To verify your installations:
node --version
npm --version
ng version

Installation
1. Clone the Repository
git clone https://github.com/RuthNyankum/Todo.git
cd Todo

3. Install Dependencies
npm install

This will install all required packages, including:
    • Angular framework 
    • TypeScript 
    • Development dependencies 
    
5. Run the Application
ng serve

The application will start on http://localhost:4200/
Open your browser and navigate to:
http://localhost:4200

Architecture Patterns
    • Core Layer: Shared services, interfaces, and utilities 
    • Features Layer: Domain-specific components organized by feature 
    
How to Use
Adding a Todo
    1. Type your task in the input field 
    2. Press Enter or click the Add Todo button 
    3. The todo appears in the list 
    
Completing a Todo
    • Click the checkbox next to a todo to toggle its completion status 
    • Completed todos will have a strikethrough style
    
Deleting a Todo
    • Click the ✕ button to remove a todo 
    
Filtering Todos
Click on the statistics at the top:
    • Total - Show all todos 
    • Active - Show only incomplete todos 
    • Completed - Show only completed todos 
    
Validation Rules
The app includes built-in validation:
    • Empty todos cannot be added 
    • Whitespace-only todos are rejected 
    • Input is automatically trimmed 
    • Add button is disabled for invalid input 
    
Technologies Used
Anguar 21
Typescript
HTML 5 & CSS3

Author
Ruth Nyankum
    • GitHub: @RuthNyankum 
    • LinkedIn: http://www.linkedin.com/in/ruthnyankum 

