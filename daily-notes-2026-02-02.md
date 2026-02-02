# React Native Movie App - Daily Notes

**Date: February 2, 2026**

---

## Today's Focus: Appwrite Backend Integration & Performance Optimization

### 1. Database Setup with Appwrite

Created a movies database in Appwrite with a "metrics" table to track search analytics.

**Important API Change**: Appwrite upgraded their API - the old `documents` methods are deprecated in favor of `tables` methods:

- ❌ Old: `listDocuments`, `createDocument`, `updateDocument`
- ✅ New: `listRows`, `createRow`, `updateRow`

### 2. Environment Configuration

Set up local environment variables for Appwrite connection in `.env`:

```bash
EXPO_PUBLIC_APPWRITE_PROJECT_ID=your_project_id
EXPO_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
EXPO_PUBLIC_APPWRITE_DATABASE_ID=your_database_id
```

**Note**: Expo requires `EXPO_PUBLIC_` prefix for client-side environment variables.

### 3. Package Installation

```bash
npm install react-native-appwrite
npm install @react-native-masked-view/masked-view
npm install react-native-url-polyfill  # Required for Appwrite compatibility
```

**Dependencies**:

- `react-native-appwrite@0.19.0` - React Native SDK with expo-file-system support
- `appwrite@21.5.0` - Web SDK (peer dependency)
- `react-native-url-polyfill@3.0.0` - URL polyfill for Appwrite APIs
- `@react-native-masked-view/masked-view@0.3.2` - For gradient text effects

---

## 4. Appwrite Service Setup

Created `services/appwrite.ts` file:

```typescript
import { Client, ID, Query, TablesDB } from "react-native-appwrite";

// Load environment variables
const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID as string;
const ENDPOINT = process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT as string;
const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID as string;

// Initialize Appwrite client
const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID);

// Create TablesDB instance
const tablesDB = new TablesDB(client);
```

**Key Learning**: Always initialize the client with `setEndpoint()` and `setProject()` before creating service instances.

---

## 5. Update Search Count Function

### Initial Implementation (Without Error Handling)

```typescript
export const updateSearchCount = async (query: string, movie: Movie) => {
  // Check if search term already exists
  const result = await tablesDB.listRows({
    databaseId: DATABASE_ID,
    tableId: "metrics",
    queries: [Query.equal("searchTerm", query)],
  });

  if (result.total > 0) {
    // Update existing row
    await tablesDB.updateRow({
      databaseId: DATABASE_ID,
      tableId: "metrics",
      rowId: result.rows[0].$id,
      data: { count: result.rows[0].count + 1 },
    });
  } else {
    // Create new row
    await tablesDB.createRow({
      databaseId: DATABASE_ID,
      tableId: "metrics",
      rowId: ID.unique(),
      data: {
        searchTerm: query,
        movie_id: movie.id,
        count: 1,
        title: movie.title,
        poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      },
    });
  }
};
```

### Improved Version (With Error Handling & Result Validation)

```typescript
export const updateSearchCount = async (query: string, movie: Movie) => {
  try {
    const result = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: "metrics",
      queries: [Query.equal("searchTerm", query)],
    });

    if (result.total > 0) {
      const existingRow = result.rows[0];

      // Store result for validation
      const updatedRow = await tablesDB.updateRow({
        databaseId: DATABASE_ID,
        tableId: "metrics",
        rowId: existingRow.$id,
        data: {
          count: existingRow.count + 1,
        },
      });

      // Check if operation succeeded
      if (!updatedRow) {
        throw new Error(`Failed to update search count for query: ${query}`);
      }
      console.log("Updated row:", updatedRow);
    } else {
      // Store result for validation
      const createdRow = await tablesDB.createRow({
        databaseId: DATABASE_ID,
        tableId: "metrics",
        rowId: ID.unique(),
        data: {
          searchTerm: query,
          movie_id: movie.id,
          count: 1,
          title: movie.title,
          poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
        },
      });

      // Check if operation succeeded
      if (!createdRow) {
        throw new Error(
          `Failed to create search count entry for query: ${query}`,
        );
      }
      console.log("Created row:", createdRow);
    }
  } catch (error) {
    console.error("Error updating search count:", error);
  }
};
```

**Key Improvements**:

1. ✅ Stored operation results in `updatedRow` and `createdRow` variables
2. ✅ Added validation checks with meaningful error messages
3. ✅ Added console.logs for debugging
4. ✅ Wrapped in try-catch for error handling
5. ✅ Better variable naming (updatedRow/createdRow vs updateResult/createResult)

**What Appwrite Row Operations Return**:
Both `updateRow()` and `createRow()` return a row object containing:

- **System fields**: `$id`, `$createdAt`, `$updatedAt`, `$permissions`
- **Custom data fields**: Your table columns (searchTerm, movie_id, count, title, poster_url)

---

## 6. Get Trending Movies Function

```typescript
export const getTrendingMovies = async (): Promise<TrendingMovie[]> => {
  try {
    const result = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: "metrics",
      queries: [
        Query.orderDesc("count"), // Sort by count descending
        Query.limit(5), // Get top 5
      ],
    });

    if (!result) {
      throw new Error("Failed to fetch trending movies");
    }

    if (result.total > 0) {
      return result.rows as unknown as TrendingMovie[];
    }
    return [];
  } catch (error) {
    throw new Error("Error fetching trending movies:", error as Error);
  }
};
```

**Key Learnings**:

- Use `Query.orderDesc()` for descending sort
- Use `Query.limit()` to restrict results
- Chain queries in the `queries` array

---

## 7. TrendingCard Component

Created `components/TrendingCard.tsx`:

```typescript
import { images } from "@/constants/images";
import MaskedView from "@react-native-masked-view/masked-view";
import { Link } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function TrendingCard({
  movie,
  index,
}: {
  movie: TrendingMovie;
  index: number;
}) {
  const { title, poster_url, count, searchTerm, movie_id } = movie;

  return (
    <Link href={`/movies/${movie_id}`} asChild>
      <TouchableOpacity className="w-32 relative pl-5">
        {/* Movie Poster */}
        <Image
          source={{ uri: poster_url }}
          className="w-32 h-48 rounded-lg"
          resizeMode="cover"
        />

        {/* Gradient Ranking Number */}
        <View className="absolute bottom-9 -left-3.5 px-2 py-1 rounded-full">
          <MaskedView
            maskElement={
              <Text className="text-6xl font-bold text-white">
                {index + 1}
              </Text>
            }
          >
            <Image
              source={images.rankingGradient}
              className="size-14"
              resizeMode="cover"
            />
          </MaskedView>
        </View>

        {/* Movie Title */}
        <Text
          className="text-light-200 font-bold mt-2 text-sm"
          numberOfLines={2}
        >
          {title}
        </Text>
      </TouchableOpacity>
    </Link>
  );
}
```

**MaskedView Pattern**:

- `maskElement` defines the shape (text in this case)
- Content inside `<MaskedView>` is the material to show through the mask
- Creates a gradient text effect by masking an image with text

---

## 8. Performance Optimization - useFetch Hook

### The Problem: Infinite Re-renders

When including `movies` in a `useEffect` dependency array, it caused infinite re-renders because:

1. Every time data is fetched, React creates a new array reference
2. The new reference triggers the useEffect
3. The useEffect triggers another fetch
4. **Infinite loop** 🔄

### Initial Attempt (Doesn't Work)

```typescript
// ❌ This doesn't help - data still changes on every render
const memoizedData = useMemo(() => data, [data]);
```

**Why it fails**: Using `[data]` as a dependency means the memo recomputes whenever `data` changes, providing zero benefit.

### Solution 1: Deep Comparison with JSON.stringify

```typescript
import { useCallback, useEffect, useState } from "react";

const useFetch = <T>({
  fetchFuction,
  autoFetch = true,
}: {
  fetchFuction: () => Promise<T>;
  autoFetch?: boolean;
}) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(autoFetch);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFuction();

      // ✅ Only update data if content has actually changed
      setData((prevData) => {
        if (JSON.stringify(prevData) === JSON.stringify(result)) {
          return prevData; // Keep the same reference
        }
        return result; // Update with new data
      });
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  }, [fetchFuction]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(autoFetch);
  }, [autoFetch]);

  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, [fetchData, autoFetch]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
    reset,
  };
};

export default useFetch;
```

**Key Techniques**:

1. **Functional setState**: `setData((prevData) => ...)` gives access to previous value
2. **Deep comparison**: `JSON.stringify(prevData) === JSON.stringify(result)` compares content
3. **Stable reference**: If content is identical, return `prevData` to maintain reference
4. **Only update when needed**: New reference only created when content actually changes

**Benefits**:

- ✅ Prevents unnecessary re-renders
- ✅ Components using this data won't re-render unless content changes
- ✅ Can safely include `data` in dependency arrays without infinite loops

### ESLint Warnings & Solutions

**Warning 1**: Complex expression in dependency array

```typescript
// ❌ ESLint doesn't like this
const memoizedData = useMemo(() => data, [JSON.stringify(data)]);

// ✅ Extract to variable
const dataString = JSON.stringify(data);
const memoizedData = useMemo(() => data, [dataString]);
```

**Warning 2**: Missing dependency

```typescript
// ESLint wants you to include 'data' when you return it
const memoizedData = useMemo(() => data, [dataString]);

// ✅ Add eslint-disable comment (intentional in this case)
// eslint-disable-next-line react-hooks/exhaustive-deps
const memoizedData = useMemo(() => data, [dataString]);
```

---

## 9. Home Screen Integration

Added trending movies section:

```typescript
export default function Home() {
  const router = useRouter();

  // Fetch trending movies
  const {
    data: trendingMovies,
    loading: loadingTrendingMovies,
    error: trendingMoviesError,
  } = useFetch({
    fetchFuction: () => getTrendingMovies(),
  });

  // Regular movies
  const {
    data: movies,
    loading: loadingMovies,
    error,
  } = useFetch({
    fetchFuction: () => fetchMovies({ query: "Iron man" }),
  });

  return (
    <View className="flex-1 bg-primary">
      <ScrollView>
        {/* Logo & Search Bar */}
        <SearchBar onPress={() => router.push("/search")} />

        {/* Trending Movies Section */}
        {trendingMovies && trendingMovies.length > 0 && (
          <>
            <Text className="text-white font-bold text-lg my-3">
              Trending Movies
            </Text>
            <FlatList
              data={trendingMovies}
              horizontal
              ItemSeparatorComponent={() => <View className="w-4" />}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.movie_id.toString()}
              renderItem={({ item, index }) => (
                <TrendingCard movie={item} index={index} />
              )}
            />
          </>
        )}

        {/* Latest Movies Grid */}
        {/* ... */}
      </ScrollView>
    </View>
  );
}
```

**Key Patterns**:

- `horizontal` prop for horizontal scrolling
- `ItemSeparatorComponent` for spacing between items (better than wrapper Views)
- `showsHorizontalScrollIndicator={false}` to hide scrollbar
- Pass `index` to child component for ranking display

---

## 10. Search Screen Integration

```typescript
useEffect(() => {
  const delayDebounceFn = setTimeout(async () => {
    if (searchQuery.trim()) {
      console.log("Searching for:", searchQuery);
      await loadMovies();

      if (movies?.length > 0 && movies?.[0]) {
        console.log("Updating search count for:", searchQuery);
        await updateSearchCount(searchQuery, movies[0]);
      }
    } else {
      reset();
    }
  }, 500); // 500ms debounce

  return () => clearTimeout(delayDebounceFn);
}, [searchQuery, loadMovies, reset, movies]);
```

**Debouncing Pattern**:

- Wait 500ms after user stops typing
- Only then trigger the search
- Prevents excessive API calls
- Cleanup function cancels pending timeouts

---

## Key Takeaways

### 1. Appwrite Best Practices

- ✅ Use TablesDB (not deprecated Documents API)
- ✅ Store operation results in variables for validation
- ✅ Use meaningful error messages with context
- ✅ Name variables semantically (`updatedRow` > `updateResult`)
- ✅ Always wrap in try-catch blocks
- ✅ Console.log results for debugging

### 2. React Native Performance

- ✅ Memoize data with deep comparison to prevent re-renders
- ✅ Use functional setState for comparing with previous state
- ✅ JSON.stringify for deep equality checks
- ✅ Understand when references change vs content changes

### 3. Component Patterns

- ✅ MaskedView for gradient effects
- ✅ ItemSeparatorComponent for FlatList spacing
- ✅ Link with asChild for navigation
- ✅ numberOfLines for text truncation

### 4. Error Handling

- ✅ Check operation results before proceeding
- ✅ Throw meaningful errors with context
- ✅ Use try-catch consistently
- ✅ Log results for debugging

---

**Total Time**: ~4 hours
**Commits**: 1 major feature commit
**New Files**: 2 (appwrite.ts, TrendingCard.tsx)
**Modified Files**: 5 (index.tsx, search.tsx, useFetch.ts, interfaces.d.ts, package.json)
