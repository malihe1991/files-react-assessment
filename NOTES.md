# Code Review Notes

## What I Noticed

### Initial Observations

1. **Type Safety Issues**
   - Missing proper TypeScript types in several places
   - Potential for `any` types or loose typing
   - Component props not properly typed

2. **Performance Concerns**
   - Potential unnecessary re-renders
   - Infinite scroll implementation could be optimized

3. **React Best Practices**
   - Missing proper dependency arrays in useEffect
   - No loading states during data fetching
   - Empty state handling could be improved
   - Duplication between Homepage and Favorites components

## What I Changed and Why

### 1. **Enhanced Type Safety**

**Changed:**
- Added comprehensive TypeScript types in `Folder.type.ts`
- Used proper type definitions for all component props
- Ensured strict typing throughout the codebase

**Why:**
- Prevents runtime errors through compile-time checks
- Improves developer experience with better IDE autocomplete
- Makes the codebase more maintainable and self-documenting

### 2. **Infinite Scroll Implementation**

**Changed:**
- Implemented proper infinite scroll with `react-infinite-scroll-component`
- Added loading states and end-of-list messages

**Why:**
- Provides better UX for large datasets
- Reduces initial load time
- Gives visual feedback during data loading

### 3. **Utility Functions**

**Changed:**
- Created `formatDateTime` utility for consistent date formatting
- Implemented `createOption` helper for action menu creation
- Centralized constants in dedicated files

**Why:**
- Reduces code duplication
- Ensures consistent formatting across the app
- Makes it easier to update date/time formats globally

### 4. **API Layer Organization**

**Changed:**
- Created dedicated `api` folder with `items.ts` containing data fetching functions
- Implemented `fetchItems()` and `fetchFavorites()` functions with proper TypeScript return types
- Created barrel export (`api/index.ts`) for cleaner imports
- Used API functions in `Homepage.tsx` and `Favorites.tsx` pages with error handling

**Why:**
- Separates data fetching logic from component logic
- Provides a centralized location for all API calls
- Makes it easier to mock or replace API endpoints
- Enables consistent error handling across data fetching operations
- Improves code reusability and maintainability

**Usage in Pages:**
- `Homepage.tsx` uses `fetchItems()` to load items from `/items.json`
- `Favorites.tsx` uses `fetchFavorites()` to load items from `/favorites.json`
- Both pages implement try-catch blocks to handle errors gracefully
- Empty arrays are set as fallback on error to prevent crashes

### 5. **Removed Inline Styles and SCSS Modules**

**Changed:**
- Removed unused SASS plugin (`pluginSass`) from `rsbuild.config.ts`
- Remove all inline css and extra classes

**Why:**
- Reduces build complexity by removing unused dependencies
- Keeps the codebase clean and focused on a single styling solution

### 6. **Using MantineNavLink Instead of Button**

**Changed:**
- Used `MantineNavLink` component from Mantine UI instead of standard button elements for navigation
- Integrated with `react-router-dom`'s `NavLink` using the `component` prop
- Applied Mantine's built-in navigation link styling and active state handling

**Why:**
- Provides better semantic HTML for navigation links
- Automatically handles active state styling when route matches
- Consistent with Mantine design system and styling
- Better accessibility with proper link semantics
- Reduces custom styling code needed for navigation states
- Built-in support for navigation indicators and hover states

**Usage in Layout:**
- `DefaultLayout.tsx` uses `MantineNavLink` with `component={NavLink}` prop
- Seamlessly integrates Mantine UI components with React Router navigation
- Provides visual feedback for active navigation items

### 7. **Constants Folder Organization**

**Changed:**
- Created dedicated `constants` folder to centralize all application constants
- Separated constants into logical files: `folder.ts` for folder-related constants and `general.ts` for general app constants
- Created barrel export (`constants/index.ts`) for cleaner imports across the codebase
- Moved all hardcoded values to constants:
  - `HOMEPAGE_OPTIONS` and `FAVORITES_OPTIONS` for folder action menus
  - `GRID_ITEMS_PER_PAGE` and `TABLE_ITEMS_PER_PAGE` for pagination
  - `NAV_ITEMS` for navigation configuration

**Why:**
- Centralizes configuration values in one location
- Makes it easy to update values without searching through multiple files
- Improves code maintainability and reduces duplication
- Provides a single source of truth for application constants
- Makes constants reusable across different components
- Enables easier testing and mocking of configuration values

**Constants Structure:**
- `constants/folder.ts` - Contains folder-related constants (options, pagination limits)
- `constants/general.ts` - Contains general application constants (navigation items)
- `constants/index.ts` - Barrel export for clean imports using `~/constants`

**Usage Across Components:**
- `Homepage.tsx` and `Favorites.tsx` import `HOMEPAGE_OPTIONS` and `FAVORITES_OPTIONS`
- `GridView.tsx` and `TableView.tsx` import pagination constants
- `DefaultLayout.tsx` imports `NAV_ITEMS` for navigation

### 8. **Using Menu Component Instead of Paper for Actions**

**Changed:**
- Replaced Paper component with Mantine's `Menu` component for folder item actions
- Used `Menu.Target` with `ActionIcon` for the trigger button (three dots icon)
- Implemented `Menu.Dropdown` with `Menu.Item` for action options
- Removed unnecessary click event handlers by directly using `option.onClick` in Menu.Item
- Simplified event handling by leveraging Menu's built-in click management

**Why:**
- Menu component provides better UX with proper dropdown positioning and animations
- Built-in accessibility features (keyboard navigation, focus management)
- Consistent with Mantine design system
- Automatic handling of menu open/close states
- Better mobile responsiveness with touch-friendly interactions
- Reduces custom event handler code by using Menu's native onClick support
- Provides visual feedback (shadows, arrows) automatically

**Implementation in FolderActions:**
- `FolderActions.tsx` uses `Menu` component with `Menu.Target` and `Menu.Dropdown`
- `Menu.Item` directly calls `option.onClick(item)` without intermediate handlers
- Uses `ActionIcon` with three dots icon as the menu trigger
- Menu automatically handles positioning and closing after selection

### 9. **Testing Setup with Vitest**

**Changed:**
- Set up Vitest as the test runner with React Testing Library
- Created `vitest.config.ts` with React plugin, jsdom environment, and path alias support
- Created `vitest.setup.ts` for test configuration (jest-dom matchers, window.matchMedia mock)
- Added test for `FolderActions` component using explicit imports (no globals)
- Configured explicit imports for all test functions (`describe`, `it`, `expect`, `vi`) from vitest

**Why:**
- Ensures code quality and prevents regressions
- Provides confidence when refactoring code
- Tests user interactions and component behavior
- Uses explicit imports for better code clarity and maintainability
- Vitest works well with ES modules and modern React setups
- Fast test execution and good TypeScript support

**Test Configuration:**
- `vitest.config.ts` - Main configuration with React plugin and jsdom environment
- `vitest.setup.ts` - Setup file extending expect with jest-dom matchers and mocking window.matchMedia for Mantine
- Explicit imports instead of globals for better code clarity

**Test Example:**
- `FolderActions.test.tsx` - Tests that menu actions correctly call onClick handlers with the correct item
- Uses React Testing Library for component rendering and user interaction simulation
- Properly handles async menu interactions with `findByText` for waiting on menu items

---

**Time Spent:** 6 hours over two days

**Approach:** Focused on incremental improvements that add value without full rewrites, prioritizing type safety, error handling, and code organization.
