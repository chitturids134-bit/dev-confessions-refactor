# Dev Confessions Refactor

## Overview
This project is a refactored version of the Dev Confessions API. The original codebase worked, but it had poor structure, unclear variable names, hardcoded configuration, and mixed responsibilities in a single file.

## Refactoring Improvements
- Renamed unclear variables to meaningful names
- Split large logic into smaller single-responsibility functions
- Reorganized the project into MVC structure
- Moved configuration into environment variables
- Added documentation with AUDIT.md and CHANGES.md
- Added inline comments for important logic

## Project Structure
- `routes/` - handles endpoint definitions
- `controllers/` - handles request and response flow
- `services/` - contains business logic

## Local Setup
```bash
npm install
node server.js