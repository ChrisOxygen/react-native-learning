import { Client, ID, Query, TablesDB } from "react-native-appwrite";
const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID as string;
const ENDPOINT = process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT as string;
const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID as string;

const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID);

const tablesDB = new TablesDB(client);

export const updateSearchCount = async (query: string, movie: Movie) => {
  try {
    // Check if the trending movie already exists

    const result = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: "metrics",
      queries: [Query.equal("searchTerm", query)],
    });

    if (result.total > 0) {
      const existingRow = result.rows[0];
      // Update the existing Row's search count
      const updatedRow = await tablesDB.updateRow({
        databaseId: DATABASE_ID,
        tableId: "metrics",
        rowId: existingRow.$id,
        data: {
          count: existingRow.count + 1,
        },
      });

      if (!updatedRow) {
        throw new Error(`Failed to update search count for query: ${query}`);
      }
      console.log("Updated row:", updatedRow);
    } else {
      // Create a new Row for the trending movie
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

export const getTrendingMovies = async (): Promise<TrendingMovie[]> => {
  try {
    const result = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: "metrics",
      queries: [Query.orderDesc("count"), Query.limit(5)],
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
