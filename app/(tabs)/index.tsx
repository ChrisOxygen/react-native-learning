import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import TrendingCard from "@/components/TrendingCard";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
import { getTrendingMovies } from "@/services/appwrite";
import useFetch from "@/services/useFetch";
import { useRouter } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";

export default function Home() {
  const router = useRouter();
  const {
    data: trendingMovies,
    loading: loadingTrendingMovies,
    error: trendingMoviesError,
  } = useFetch({
    fetchFuction: () => getTrendingMovies(),
  });
  const {
    data: movies,
    loading: loadingMovies,
    error,
  } = useFetch({
    fetchFuction: () => fetchMovies({ query: "Iron man" }),
  });
  return (
    <View className="flex-1 bg-primary">
      <Image
        source={images.bg}
        className="absolute w-full z-0"
        resizeMode="cover"
      />

      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 10,
          minHeight: "100%",
        }}
      >
        <Image
          source={icons.logo}
          className="w-12 h-10 mt-20 mb-5 mx-auto"
          resizeMode="cover"
        />
        <View className="flex-1 mt-5">
          <SearchBar
            onPress={() => router.push("/search")}
            placeholder="Search movies, TV shows..."
          />
          {trendingMovies && trendingMovies.length > 0 && (
            <>
              <Text className=" text-white font-bold text-lg my-3">
                Trending Movies
              </Text>
              <FlatList
                data={trendingMovies}
                horizontal
                ItemSeparatorComponent={() => <View className="w-4"></View>}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.movie_id.toString()}
                className="mb-4 mt-3 "
                renderItem={({ item, index }) => (
                  <TrendingCard movie={item} index={index} />
                )}
              />
            </>
          )}
        </View>
        {loadingMovies || loadingTrendingMovies ? (
          <ActivityIndicator size="large" color="#fff" className="my-10" />
        ) : error || trendingMoviesError ? (
          <Text>
            Something went wrong:{" "}
            {error?.message || trendingMoviesError?.message}
          </Text>
        ) : (
          <>
            <View className="flex-1 mt-5">
              <Text className=" text-white font-bold text-lg mb-3">
                Latest Movies
              </Text>
              <FlatList
                data={movies}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{
                  justifyContent: "space-between",
                  marginBottom: 20,
                  paddingRight: 5,
                  gap: 20,
                }}
                className="mt-2 pb-32"
                scrollEnabled={false}
                renderItem={({ item }) => <MovieCard {...item} />}
              />
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}
