import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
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
        </View>
        {loadingMovies ? (
          <ActivityIndicator size="large" color="#fff" className="my-10" />
        ) : error ? (
          <Text>Something went wrong: {error.message}</Text>
        ) : (
          <>
            <View className="flex-1 mt-5">
              <Text className=" text-white font-sembold mb-3">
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
