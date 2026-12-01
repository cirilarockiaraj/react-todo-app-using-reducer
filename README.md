# React Todo App – useReducer

A simple React Todo application refactored from `useState` to `useReducer` for centralized and predictable state management. The application supports CRUD operations and task filtering by status.

## Features

- Add, view, update, and delete tasks.
- Manage task names and descriptions.
- Track task status and filter tasks by status.
- Clear and reset the task form.
- Manage application state using the `useReducer` hook.
- Handle state updates through reducer actions.

## Tech Stack

- React.js
- JavaScript (ES6+)
- HTML5 and CSS3
- React Hooks (`useReducer`)
- Font Awesome icons

## State Management

Previously, the application used `useState` to manage individual state values. It now uses `useReducer` to manage task data, form inputs, and task operations through a centralized reducer.

| Action | Description |
| --- | --- |
| `SET_TASK_NAME` | Updates the task name. |
| `SET_TASK_DESC` | Updates the task description. |
| `ADD_TODO` | Adds a new task. |
| `UPDATE_TODO` | Updates an existing task. |
| `DELETE_TASK` | Deletes the selected task. |
| `CLEAR_FORM` | Resets the task form. |

### State Flow

```text
User Interaction → Dispatch Action → Reducer → Updated State → UI Re-render
```

### Benefits of useReducer

- Centralized state management.
- Predictable and immutable state updates.
- Reduced complexity when handling related state variables.
- Improved code readability and maintainability.
- Easier management of CRUD operations.

## Getting Started

Open the project directory and install the dependencies:

```bash
npm install
```

Start the development server (assuming a Vite-based project):

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Learning Outcome

This project demonstrates how to migrate from `useState` to `useReducer`, implement action-based state management, handle controlled form inputs, and perform immutable CRUD operations in React.

## Author

**Ciril Arockiaraj S**

- LinkedIn: [ciril-arockiaraj-s](https://www.linkedin.com/in/ciril-arockiaraj-s/)
- GitHub: [cirilarockiaraj](https://github.com/cirilarockiaraj)

---