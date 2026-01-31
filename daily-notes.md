# Daily Notes - Movie App Development

---

## January 31, 2026 - FlatList Mastery & Search Implementation 🔍

### What We Accomplished Today

Today was a productive day focused on implementing core functionality for displaying and searching movies using the TMDB API. We made two significant commits that transformed our app from a basic setup to a fully functional movie browsing experience.

### Commits Made Today

1. **0af6403** - `feat: implement movie listing with TMDB API integration` (2 hours ago)
   - Added MovieCard component with poster, rating, and release year display
   - Integrated TMDB API for fetching movies
   - Updated home screen to display movie grid with FlatList
   - Fixed API authentication using READ_ACCESS_TOKEN (this was the API key issue!)
   - Added loading and error states with ActivityIndicator

2. **c40c5c0** - `feat: Implemented functional search screen with debounced API calls and MovieCard component` (7 minutes ago)
   - Built fully functional search screen with real-time movie search
   - Implemented debounced API calls (500ms delay) for performance optimization
   - Enhanced SearchBar component to support controlled input state
   - Added comprehensive FlatList features (ListHeaderComponent, ListEmptyComponent)
   - Created COMMIT_INSTRUCTIONS.md for standardizing git messages

### Files Modified Today

- [app/(tabs)/index.tsx](<app/(tabs)/index.tsx>) - Home screen with movie grid display
- [app/(tabs)/search.tsx](<app/(tabs)/search.tsx>) - Complete search functionality implementation
- [components/SearchBar.tsx](components/SearchBar.tsx) - Enhanced with controlled input
- [components/MovieCard.tsx](components/MovieCard.tsx) - New component for displaying movie items
- [services/api.ts](services/api.ts) - TMDB API integration
- [services/useFetch.ts](services/useFetch.ts) - Added useCallback for reset function
- [COMMIT_INSTRUCTIONS.md](COMMIT_INSTRUCTIONS.md) - New file for commit guidelines

---

## React Native Learning Notes - FlatList and Search Implementation

### Today's Core Learning

Today I learned how to fetch items from the TMDB API and display them on the home screen (index file in the tabs). The journey involved mastering the FlatList component and implementing a sophisticated search feature with performance optimization.

### FlatList Component - Deep Dive

The most important component we worked with was the **FlatList**. It's incredibly powerful and receives several important props:

#### Essential Props:

- **data** - The list of items to display (our movies array)
- **keyExtractor** - Gets the item or ID of each item in the data array (crucial for React's reconciliation)
- **numColumns** - Specifies how many columns to display (we used 3 for a grid layout)
- **columnWrapperStyle** - CSS styling for the flat list layout when using multiple columns
- **className** - Additional styling classes (via NativeWind/Tailwind)
- **scrollEnabled** - We set this to false in certain scenarios
- **renderItem** - Renders each item in the flat list. Takes a function that returns components (our MovieCard)

#### Advanced Props We Explored:

- **ListEmptyComponent** - Component to display when the list is empty (perfect for "no results" messaging)
- **ListHeaderComponent** - Similar to components in other libraries (like shadcn) that have headers and footers, FlatList has these as well. We used this for placing our search UI, loading states, and result counts above the scrollable list.

### Search Page Implementation

We moved into the search page where we displayed the FlatList again, but this time with sophisticated search functionality.

#### Key Implementation Details:

1. **Custom Hook Integration**
   - Imported the `useFetch` hook and passed in the `fetchMovies` function with a query parameter
   - On the home page, we didn't pass a query (just fetched "Iron man")
   - On the search page, we passed the dynamic search query
   - Used `autoFetch=false` for manual control of when to fetch data

2. **State Management**
   - The search query is stored using `useState` inside the component
   - Made SearchBar a controlled component by passing `value` and `onChangeText` props
   - Enabled two-way data binding between state and UI

3. **Performance Optimization - Debouncing**
   - Used `useEffect` to create a debounce function that waits 500 milliseconds after the user finishes typing
   - Prevents excessive API calls while typing
   - Pattern: `setTimeout` to delay execution + `clearTimeout` in cleanup function
   - Only triggers search when `searchQuery.trim()` is not empty
   - Calls `reset()` to clear results when query is emptied

4. **Enhanced User Experience**
   - Conditional rendering for loading, error, and empty states
   - ActivityIndicator for loading feedback
   - Error messages displayed in red text
   - Result count with bolded query text
   - Custom empty state messaging depending on whether user has searched yet

### Technical Patterns Learned

#### Controlled Components in React Native

```typescript
// SearchBar now accepts value and onChangeText props
<TextInput
  value={value}
  onChangeText={onChangeText}
/>
```

#### Debounce Pattern with useEffect

```typescript
useEffect(() => {
  const timer = setTimeout(() => {
    if (searchQuery.trim()) {
      fetchData(searchQuery);
    } else {
      reset();
    }
  }, 500);

  return () => clearTimeout(timer); // Cleanup to prevent memory leaks
}, [searchQuery]);
```

#### useCallback for Stable References

- Wrapped the `reset` function in `useCallback` with `autoFetch` dependency
- Prevents unnecessary re-creations
- Maintains referential stability in useEffect dependencies

### Issues Encountered & Resolved

**The API Key Problem** 🔑

The main issue I faced was using the wrong API key. Initially, I was trying to use the wrong authentication method with TMDB. Once I corrected my API key to use the `READ_ACCESS_TOKEN` instead of the regular API key, everything worked perfectly. This was a crucial lesson in understanding different authentication methods for APIs.

### Key Takeaways

1. **FlatList is incredibly versatile** - It's not just for simple lists, but can handle complex layouts with headers, footers, empty states, and multi-column grids
2. **Debouncing is essential** - For any user input that triggers API calls, debouncing prevents performance issues and reduces unnecessary requests
3. **Controlled components give you power** - By making components controlled, you can easily manipulate and respond to user input
4. **Custom hooks with options** - The `autoFetch` parameter in our useFetch hook demonstrates how to make hooks flexible for different use cases
5. **Cleanup functions matter** - Always cleanup timers, subscriptions, etc. in useEffect to prevent memory leaks
6. **API authentication varies** - Different APIs have different authentication methods; read the docs carefully!

### What to Study Next

- React Native Navigation patterns (we'll need this for movie detail pages)
- More advanced FlatList optimization (virtualization, getItemLayout)
- Error handling patterns and retry logic
- API caching strategies for better performance
- TypeScript patterns for better type safety with API responses

---

## What We Built Today 🎬

Today was all about setting up the foundation of our movie app - from navigation to API integration. Let's break it down!

---

## 1. Tab Navigation Design 🎨

We customized the bottom tab bar to make it look slick with focused/unfocused states.

### Key Concepts:

- **screenOptions**: Global styling for all tab items
- **Conditional rendering**: Different UI based on `focused` state
- **ImageBackground**: Used for the highlight effect when a tab is selected

```typescript
<Tabs
  screenOptions={{
    tabBarShowLabel: false,
    tabBarStyle: {
      backgroundColor: "#0f0d23",
      borderRadius: 50,
      position: "absolute",
      height: 52,
    },
  }}
>
```

**💡 What to read about:**

- React Native Navigation patterns
- Conditional rendering in React
- ImageBackground component

---

## 2. App Configuration (app.json) ⚙️

The `app.json` file is like your app's resume - it tells Expo everything about your app.

### What We Configured:

- **App icon**: Set `icon` to our logo for iOS/Android/Web
- **Splash screen**: The first screen users see when opening the app
- **Adaptive icons**: Android-specific icons with background colors
- **Favicon**: For web version

```json
{
  "expo": {
    "icon": "./assets/images/logo.png",
    "splash": {
      "image": "./assets/images/logo.png"
    }
  }
}
```

**💡 What to read about:**

- Expo app configuration
- Android adaptive icons
- Asset optimization for mobile apps

---

## 3. ScrollView for Long Content 📜

ScrollView lets users scroll through content that's longer than the screen.

### Important Props:

- **showsVerticalScrollIndicator={false}**: Hides that ugly scrollbar
- **contentContainerStyle**: Styles the scrollable content (NOT the ScrollView itself!)

```typescript
<ScrollView
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{
    paddingBottom: 10,
    minHeight: "100%",
  }}
>
  {/* Your long content here */}
</ScrollView>
```

### Common Gotcha:

- `style` → styles the ScrollView container
- `contentContainerStyle` → styles the content inside

**💡 What to read about:**

- Difference between View and ScrollView
- FlatList vs ScrollView (for lists)

---

## 4. Reusable SearchBar Component 🔍

Created a searchable input that routes users to the search page when clicked.

### Key Features:

- Search icon with custom tint color
- TextInput with placeholder styling
- onPress navigation (non-editable for now)

```typescript
<SearchBar
  onPress={() => router.push("/search")}
  placeholder="Search movies, TV shows..."
/>
```

### Inside the Component:

```typescript
<TextInput
  placeholder={placeholder}
  onPress={onPress}
  placeholderTextColor="#a8b5db"
  className="ml-2 flex-1 text-white"
/>
```

**💡 What to read about:**

- TextInput component properties
- Component composition in React
- expo-router navigation

---

## 5. TMDB API Integration 🌐

Connected to The Movie Database (TMDB) API to fetch real movie data.

### What We Did:

1. Created an account at [themoviedb.org](https://www.themoviedb.org/)
2. Got a free API key
3. Built a fetch function that handles both search and discovery

```typescript
export const fetchMovies = async ({ query }: { query: string }) => {
  const endpoint = query
    ? `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : `${BASE_URL}/discover/movie`;

  const response = await fetch(endpoint, {
    method: "GET",
    headers: { Authorization: `Bearer ${API_KEY}` },
  });

  const data = await response.json();
  return data.results;
};
```

### Why encodeURIComponent?

When users type "Spider-Man 2", the space and hyphen need to be URL-safe: `Spider-Man%202`

**💡 What to read about:**

- REST APIs and HTTP methods
- Authentication with Bearer tokens
- Environment variables (EXPO*PUBLIC*)
- URL encoding

---

## 6. Custom useFetch Hook 🎣

Built a reusable hook that handles loading, errors, and data - just like TanStack Query!

### The Problem:

Every time we fetch data, we need:

- Loading state (show spinner)
- Error state (show error message)
- Data state (show results)

Writing this repeatedly = boring and error-prone 😴

### The Solution:

```typescript
const useFetch = <T>({ fetchFuction, autoFetch = true }) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(autoFetch);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFuction();
      setData(result);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  }, [fetchFuction]);

  useEffect(() => {
    if (autoFetch) fetchData();
  }, [fetchData, autoFetch]);

  return { data, loading, error, refetch: fetchData, reset };
};
```

### Using It:

```typescript
const { data, loading, error } = useFetch({
  fetchFuction: () => fetchMovies({ query: "" }),
  autoFetch: true
});

if (loading) return <Loading />;
if (error) return <Error />;
return <MovieList movies={data} />;
```

### Why useCallback?

Without it, `fetchData` gets recreated every render → infinite loop in useEffect 💥

**💡 What to read about:**

- Custom hooks in React
- TypeScript generics (`<T>`)
- useCallback and dependency arrays
- Why infinite loops happen in useEffect

---

## Key Takeaways 🎯

1. **ScrollView vs View**: Use ScrollView for content longer than the screen
2. **contentContainerStyle**: For styling scrollable content (common mistake!)
3. **Custom hooks**: Write once, use everywhere (DRY principle)
4. **useCallback**: Prevents unnecessary re-renders and infinite loops
5. **TypeScript generics**: Makes our hook work with any data type
6. **API structure**: Conditional endpoints based on user input

---

## Tomorrow's Goals 🚀

- [ ] Display fetched movies in a FlatList
- [ ] Create MovieCard component
- [ ] Implement actual search functionality
- [ ] Handle loading and error states in UI
- [ ] Add pull-to-refresh

---

## Resources to Explore 📚

**React Native:**

- [ScrollView docs](https://reactnative.dev/docs/scrollview)
- [TextInput docs](https://reactnative.dev/docs/textinput)
- [Navigation patterns](https://reactnavigation.org/docs/hello-react-navigation)

**React Hooks:**

- [Custom Hooks guide](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [useCallback explained](https://react.dev/reference/react/useCallback)
- [useEffect dependency array](https://react.dev/reference/react/useEffect#specifying-reactive-dependencies)

**TypeScript:**

- [Generics in TypeScript](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Type vs Interface](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)

**APIs:**

- [TMDB API docs](https://developer.themoviedb.org/docs)
- [Fetch API basics](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

---

_Keep building, keep learning! 💪_
