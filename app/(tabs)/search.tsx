import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
import { updateSearchCount } from "@/services/appwrite";
import useFetch from "@/services/useFetch";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, Text, View } from "react-native";

export default function Search() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const {
    data: movies,
    loading: loadingMovies,
    error,
    refetch: loadMovies,
    reset,
  } = useFetch({
    fetchFuction: () => fetchMovies({ query: searchQuery }),
    autoFetch: false,
  });

  useEffect(() => {
    // debounce fetching
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim()) {
        // only fetch if search query is not empty
        console.log("Searching for:", searchQuery);
        // console.log("Movies found:", movies[0]);
        // updateSearchCount(searchQuery, movies[0]);
        await loadMovies();

        if (movies?.length > 0 && movies?.[0]) {
          // Update search count only when movies are loaded successfully
          // and there is a valid search query
          // Note: Assuming movies[0] is representative for the search term
          console.log("Updating search count for:", searchQuery);
          await updateSearchCount(searchQuery, movies[0]);
        }
      } else {
        reset();
      }
    }, 500); // adjust the debounce delay as needed

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, loadMovies, reset, movies]);

  // useEffect(() => {
  //   if (
  //     loadingMovies === false &&
  //     !error &&
  //     movies?.length > 0 &&
  //     searchQuery.trim()
  //   ) {
  //     // Update search count only when movies are loaded successfully
  //     // and there is a valid search query
  //     // Note: Assuming movies[0] is representative for the search term
  //     console.log("Updating search count for:", searchQuery);
  //     updateSearchCount(searchQuery, movies[0]);
  //   }
  // }, [searchQuery, movies, loadingMovies, error]);

  return (
    <View className="flex-1 bg-primary">
      <Image
        source={images.bg}
        className="absolute w-full z-0"
        resizeMode="cover"
      />

      <View className="flex-1 mt-5">
        <FlatList
          data={movies}
          keyExtractor={(item) => item.id.toString()}
          numColumns={3}
          columnWrapperStyle={{
            justifyContent: "space-between",
            marginBottom: 20,
            paddingRight: 5,
            gap: 16,
            marginVertical: 16,
          }}
          className="px-5"
          scrollEnabled={false}
          renderItem={({ item }) => <MovieCard {...item} />}
          ListHeaderComponent={
            <>
              <View className=" w-full flex-row justify-center mt-20">
                <Image
                  source={icons.logo}
                  className="w-12 h-10 "
                  resizeMode="cover"
                />
              </View>
              <View className=" my-5">
                <SearchBar
                  value={searchQuery}
                  onChangeText={(text: string) => setSearchQuery(text)}
                  placeholder="Search movies, TV shows..."
                />
              </View>
              {loadingMovies && (
                <ActivityIndicator
                  size="large"
                  color="#fff"
                  className="my-10"
                />
              )}

              {error && (
                <Text className="text-red-500 px-5 my-3">
                  Error: {error.message}
                </Text>
              )}
              {!loadingMovies &&
                !error &&
                searchQuery.trim() &&
                movies?.length > 0 && (
                  <Text className="text-white px-5 my-3">
                    Results for <Text className="font-bold">{searchQuery}</Text>
                  </Text>
                )}
            </>
          }
          ListEmptyComponent={
            !loadingMovies && !error ? (
              <View className="mt-10 px-5">
                <Text className="text-white text-center">
                  {searchQuery.trim()
                    ? "No results found."
                    : "Start typing to search for movies..."}
                </Text>
              </View>
            ) : null
          }
        />
      </View>
    </View>
  );
}
