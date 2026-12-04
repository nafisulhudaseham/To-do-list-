# Simple To-Do Application

A lightweight to-do web application built with HTML, CSS, and vanilla JavaScript (ES Modules) that allows users to view, add, complete, and delete tasks in memory.

## API Used
- JSONPlaceholder (`https://jsonplaceholder.typicode.com/todos?_limit=6`)

## File Responsibilities
- `js/api.js`: Fetches initial to-do items from the public API.
- `js/ui.js`: Handles DOM creation, task rendering, count updates, and loading/error/empty UI states.
- `js/main.js`: Connects `api.js` and `ui.js`, manages in-memory task state, and handles form submission and button events.
