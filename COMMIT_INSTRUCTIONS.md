# Git Commit Agent Instructions

## Overview

This document defines the structured commit message format for the movie-app project. All commits should follow this format to maintain a comprehensive and analyzable git history.

---

## Commit Message Structure

```
[TYPE]: Brief summary (max 72 chars)

### What Changed
[2-3 sentences describing overall changes and purpose]

### Files Modified
- path/to/file.tsx: Specific changes (what was added/removed/modified)
- path/to/another.tsx: Specific changes
[List ALL modified files with details]

### Technical Details
- New dependencies: [list packages]
- Components created/modified: [component names]
- Hooks/state management: [changes]
- Navigation changes: [routes/screens]
- API integrations: [endpoints/services]
- React Native specific: [native modules, platform-specific code]
- Styling approach: [Tailwind/StyleSheet/inline]

### Learning Notes
[New React Native concepts, patterns, or techniques used in this commit]

### Context
[Why: feature addition, bug fix, refactoring, setup, etc.]
```

---

## Commit Types

| Type       | Description                       | Example                                     |
| ---------- | --------------------------------- | ------------------------------------------- |
| `feat`     | New feature                       | Adding movie search functionality           |
| `fix`      | Bug fix                           | Fixing navigation crash on Android          |
| `refactor` | Code restructuring                | Reorganizing component folder structure     |
| `style`    | UI/styling changes                | Updating tab bar design                     |
| `chore`    | Config, dependencies, maintenance | Updating dependencies, modifying .gitignore |
| `docs`     | Documentation only                | Adding README, updating comments            |
| `perf`     | Performance improvements          | Optimizing FlatList rendering               |
| `init`     | Initial setup                     | Project scaffolding, initial configuration  |

---

## Section Guidelines

### 1. Brief Summary (First Line)

- **Max 72 characters**
- Start with commit type in lowercase
- Be concise but descriptive
- Examples:
  - ✅ `feat: Implemented home screen with search functionality`
  - ✅ `fix: Resolved infinite loop in useFetch hook`
  - ❌ `updated stuff` (too vague)
  - ❌ `feat: Added a really long description that exceeds the character limit` (too long)

### 2. What Changed

- **2-3 sentences** summarizing the overall changes
- Focus on the **what** and high-level **purpose**
- Think of this as the executive summary
- Example:
  ```
  Built the home screen UI with a background image, centered logo, and
  integrated search bar component that navigates to the search screen.
  Created a reusable SearchBar component with purple accent styling
  matching the app's design system.
  ```

### 3. Files Modified

- **List every file** that was changed
- Use relative paths from project root
- For each file, describe **specific changes**:
  - What was added (new functions, components, imports)
  - What was removed
  - What was modified (line numbers optional but helpful)
  - Configuration changes
- Mark new files with `NEW FILE`
- Example:
  ```
  - app/(tabs)/index.tsx: Transformed from basic placeholder to full home
    screen layout with ScrollView, background image, centered logo,
    SearchBar integration with router navigation
  - components/SearchBar.tsx: NEW FILE - Created reusable search bar with
    flex-row layout, dark background, rounded-full shape, TextInput with
    placeholder support
  ```

### 4. Technical Details

Use these categories as applicable:

#### New dependencies

```
- New dependencies: react-query@5.0.0, axios@1.6.0
- New dependencies: None (using existing packages)
```

#### Components created/modified

```
- Components created/modified: SearchBar (new), MovieCard (modified),
  HomeScreen (redesigned)
```

#### Hooks/state management

```
- Hooks/state management: useFetch custom hook, useState for search query,
  useEffect for auto-fetch
```

#### Navigation changes

```
- Navigation changes: Added /movies/[id] dynamic route, updated tab
  navigation order
```

#### API integrations

```
- API integrations: TMDB search/movie endpoint, Bearer token auth,
  environment variables
```

#### React Native specific

```
- React Native specific: ImageBackground for highlight effect,
  ScrollView contentContainerStyle, Platform.OS checks
```

#### Styling approach

```
- Styling approach: Tailwind CSS via NativeWind with custom color classes
```

### 5. Learning Notes

- **Document new concepts** learned or applied
- Include React Native patterns, best practices, gotchas
- Think: "What would I want to remember if I saw this code in 6 months?"
- Examples:
  ```
  - ScrollView contentContainerStyle property controls scroll container
    layout (different from style prop)
  - useCallback prevents infinite loops in useEffect when function is a
    dependency
  - TintColor prop dynamically colors Image components without multiple
    asset files
  - Expo environment variables use EXPO_PUBLIC_ prefix for client access
  ```

### 6. Context

- **One sentence** explaining the "why"
- Examples:
  ```
  - Feature addition - implementing the main home screen as the app's
    landing page
  - Bug fix - resolving crash caused by undefined movie data
  - Refactoring - improving code organization for better maintainability
  - Performance optimization - reducing unnecessary re-renders
  ```

---

## Execution Process

### Step 1: Analyze Changes

```bash
git status
git diff
```

Review all modified, added, and deleted files.

### Step 2: Stage Files

```bash
git add .
```

Or selectively stage specific files:

```bash
git add app/(tabs)/index.tsx components/SearchBar.tsx
```

### Step 3: Generate Commit Message

Follow the structure above, ensuring:

- ✅ All sections are filled out
- ✅ All modified files are listed
- ✅ Technical details are accurate
- ✅ Learning notes capture new concepts
- ✅ Context explains the "why"

### Step 4: Commit

```bash
git commit -m "[Your detailed message]"
```

---

## Best Practices

### DO:

✅ Commit frequently (after completing logical units of work)
✅ Be specific about file names and component names
✅ Include exact line numbers when referencing significant changes
✅ Note all imports added/removed
✅ Document all new files created
✅ Capture learning moments (this is a learning project!)
✅ Focus on **WHAT** changed, **WHERE** it changed, **WHY** it changed
✅ Use present tense ("Add feature" not "Added feature")

### DON'T:

❌ Make vague commits ("fixed stuff", "updates")
❌ Skip the detailed sections
❌ Forget to list all modified files
❌ Commit broken code (test first!)
❌ Mix unrelated changes in one commit
❌ Use past tense in commit messages
❌ Exceed 72 characters in the summary line

---

## Example Commit

```
feat: Implemented home screen with search functionality and background design

### What Changed
Built the home screen UI with a background image, centered logo, and
integrated search bar component that navigates to the search screen.
Created a reusable SearchBar component with purple accent styling
matching the app's design system.

### Files Modified
- app/(tabs)/index.tsx: Transformed from basic placeholder to full home
  screen layout with ScrollView, background image (images.bg), centered
  logo (w-12 h-10, mt-20), SearchBar integration with router navigation
  to /search screen, added imports (SearchBar, icons, images, useRouter,
  Image, ScrollView), configured contentContainerStyle with paddingBottom
  and minHeight
- components/SearchBar.tsx: NEW FILE - Created reusable search bar with
  flex-row layout, dark background (bg-dark-200), rounded-full shape,
  horizontal padding (px-5 py-4), search icon (tintColor #ab8bff),
  TextInput with placeholder support, onPress handler for navigation,
  placeholder text color (#a8b5db), white text color, flex-1 for expansion

### Technical Details
- New dependencies: None (using existing expo-router, react-native core)
- Components created/modified: SearchBar (new reusable component), Home
  screen (complete redesign)
- Hooks/state management: useRouter hook for navigation
- Navigation changes: Added navigation from home SearchBar to /search
  route via router.push
- React Native specific: ScrollView with contentContainerStyle, Image
  with absolute positioning for background, TextInput with custom styling
- Styling approach: Tailwind CSS via NativeWind with custom color classes
  (bg-primary, bg-dark-200, text-white)

### Learning Notes
- ScrollView contentContainerStyle property for controlling scroll
  container layout (different from style prop)
- Absolute positioning for background images in React Native (position
  absolute on Image, z-0 for layering)
- TextInput onPress handler pattern for non-editable search bars that
  trigger navigation
- Creating reusable components with TypeScript props interface (inline
  type definition)
- TintColor for icon theming without multiple image assets
- Router.push() pattern for programmatic navigation in Expo Router

### Context
Feature addition - implementing the main home screen as the app's landing
page with search functionality. This establishes the core navigation
pattern and reusable UI components for the movie app.
```

---

## Quick Reference

**When to commit:**

- ✅ Completed a feature or component
- ✅ Fixed a bug
- ✅ Finished refactoring a section
- ✅ Added configuration or dependencies
- ✅ At logical checkpoints in development

**Commit frequency:**

- Commit often! Small, focused commits are better than large, complex ones
- Aim for commits that represent a single logical change
- Each commit should be potentially revertible

---

## Notes for Learning Projects

Since this is a learning project, the **Learning Notes** section is especially important:

- Document patterns you discover
- Note React Native gotchas
- Record TypeScript learnings
- Capture problem-solving approaches
- Link concepts to external resources

This creates a searchable knowledge base in your git history! 🎓

---

_Last updated: January 31, 2026_
