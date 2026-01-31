import { icons } from "@/constants/icons";
import { Link } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

// interface Movie {
//   id: number;
//   title: string;
//   adult: boolean;
//   backdrop_path: string;
//   genre_ids: number[];
//   original_language: string;
//   original_title: string;
//   overview: string;
//   popularity: number;
//   poster_path: string;
//   release_date: string;
//   video: boolean;
//   vote_average: number;
//   vote_count: number;
// }

export default function MovieCard({
  title,
  id,

  poster_path,
  release_date,
  vote_average,
}: Movie) {
  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity className=" w-[30%]">
        <Image
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : "https://via.placeholder.com/00x400?text=No+Image",
          }}
          className="w-full h-52 rounded-lg"
          resizeMode="cover"
        />
        <Text className="text-white mt-2 text-sm" numberOfLines={1}>
          {title}
        </Text>
        <View className="flex-row items-center mt-1">
          <Image source={icons.star} className="size-4" resizeMode="contain" />
          <Text className="text-whitetext-xs">
            {Math.round(vote_average / 2)}
          </Text>
        </View>
        <View className="flex-row items-center mt-1 justify-between">
          <Text className="text-white text-xs">
            {new Date(release_date).getFullYear()}
          </Text>
          {/* <Text className="text-white text-xs">
            Movie
          </Text> */}
        </View>
      </TouchableOpacity>
    </Link>
  );
}
