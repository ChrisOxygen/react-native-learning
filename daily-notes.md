# Today's Learning - Movie App Development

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
