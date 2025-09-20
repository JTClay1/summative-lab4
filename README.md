# Personal Project Showcase App

This is a simple React app built as part of Summative Lab 4. It allows users to add personal projects, search through them, and view them in a structured list.

## Features
- Add a new project with a title and description.
- Projects appear at the top of the list when added.
- Search bar filters projects by title in real time.
- Each project is displayed in a card with a title, description, and placeholder image.
- Clean layout and basic styling with CSS.

## File Structure
- `src/App.jsx`: Root component, manages state and renders header, AddProject, SearchBar, and ProjectList.
- `src/components/AddProject.jsx`: Form for creating a new project and submitting it to the parent.
- `src/components/SearchBar.jsx`: Controlled input for searching projects.
- `src/components/ProjectList.jsx`: Renders a list of projects or a fallback message if none exist.
- `src/components/ProjectCard.jsx`: Displays a single project in a simple card format.
- `src/data.js`: Contains seed project data (not wired in by default).
- `src/App.css`: Styles for layout, borders, spacing, and general UI.
- `src/__tests__/App.test.jsx`: Basic test suite to confirm the app header renders.
- Config files: `jest.config.cjs`, `babel.config.cjs`, `src/setupTests.cjs`, and mocks for Jest testing.

## Installation
1. Clone this repository or download it.
2. Navigate into the project folder.
3. Install dependencies:
    npm install

## Running the App
- Start the development server:
    npm run dev
- Build for production:
    npm run build
- Preview the production build:
    npm run preview

## Testing
- Run tests using Jest and React Testing Library

## Notes
- This project uses React 19 with Vite.
- Styling is minimal and focuses on structure rather than design
- Projects are stored only in memory (state). Refreshing page clears list