# User Management Dashboard

A React.js admin dashboard for CRUD operations on user data using the JSONPlaceholder REST API.

## Project Overview

This application allows administrators to view, search, filter, sort, add, edit, and delete users through a clean, responsive UI. It uses JSONPlaceholder as a mock backend, so all write operations (POST/PUT/DELETE) return simulated success responses — local state is updated immediately to reflect changes.

## Installation

```bash
git clone <repo-url>
cd user-management-dashboard
npm install
```

## Running the Project

```bash
# Development
npm run dev

# Production build
npm run build
npm run preview
```

The app runs at `http://localhost:5173` by default.

## Folder Structure

```
src/
├── api/
│   └── userService.js       # Axios CRUD wrappers
├── components/
│   ├── Header.jsx            # Top bar with Add User button
│   ├── SearchBar.jsx         # Real-time search input
│   ├── FilterPopup.jsx       # Multi-field filter dropdown
│   ├── UserTable.jsx         # Sortable data table
│   ├── UserRow.jsx           # Individual table row + actions
│   ├── UserForm.jsx          # Add/Edit modal with validation
│   ├── ConfirmDelete.jsx     # Delete confirmation modal
│   ├── Pagination.jsx        # Page controls + page size selector
│   ├── LoadingSpinner.jsx    # Loading state UI
│   └── ErrorAlert.jsx        # Error message banner
├── utils/
│   ├── constants.js          # API_URL, PAGE_SIZE_OPTIONS, DEPARTMENTS
│   ├── validators.js         # Form validation logic
│   └── helpers.js            # mapUser() data transformation
├── App.jsx                   # Root component with all state
├── main.jsx                  # Application entry point
└── index.css                 # Tailwind CSS import
```

## Libraries Used

| Library | Purpose |
|---|---|
| React 19 | UI framework |
| Vite | Build tool and dev server |
| Axios | HTTP requests |
| Tailwind CSS v4 | Utility-first styling |

## Engineering Assumptions

**Name splitting:** JSONPlaceholder returns a single `name` field (e.g., `"Leanne Graham"`). The app splits on the first space to produce `firstName` and `lastName`. Multi-word last names are preserved intact.

**Department assignment:** JSONPlaceholder has no department field. Departments are assigned deterministically by cycling through `["Engineering", "IT", "Sales", "HR", "Marketing", "Finance", "Operations"]` based on the user's index in the initial fetch.

**Write operations:** JSONPlaceholder is read-only — POST/PUT/DELETE return mock success responses but do not persist. Local React state is updated immediately on success to reflect changes in the UI.

**IDs for new users:** JSONPlaceholder always returns `id: 11` for POST requests. The app uses `Date.now()` as a fallback ID to avoid collisions when adding multiple users in a session.

## Challenges Faced

- **Read-only API:** All mutations are reflected only in local state. A real backend would require changes only to `userService.js`.
- **No first/last name fields:** Required a mapping layer (`helpers.js`) to split names on fetch.
- **Pagination + filter interaction:** `currentPage` must reset to 1 whenever search, filter, or sort changes to prevent showing empty pages.

## Future Improvements

- Replace JSONPlaceholder with a persistent REST or GraphQL backend.
- Add JWT / OAuth authentication with role-based access control.
- Add column visibility toggles and CSV export.
- Implement optimistic updates with rollback on API failure.
- Add full WCAG 2.1 keyboard navigation and accessibility support.
