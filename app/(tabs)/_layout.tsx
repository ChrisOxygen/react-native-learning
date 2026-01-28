import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { Tabs } from "expo-router";
import React from "react";
import {
  Image,
  ImageBackground,
  ImageSourcePropType,
  Text,
  View,
} from "react-native";

export default function _layout() {
  function TabIcon({
    focused,
    title,
    icon,
  }: {
    focused: boolean;
    title: string;
    icon: ImageSourcePropType;
  }) {
    if (focused) {
      return (
        <ImageBackground
          source={images.highlight}
          className="flex flex-row w-full flex-1 min-w-[112px] min-h-14 mt-4 justify-center items-center rounded-full overflow-hidden"
        >
          <Image source={icon} tintColor={"#151312"} className="size-5" />
          <Text className="text-secondary text-base font-semi-bold ml-2">
            {title}
          </Text>
        </ImageBackground>
      );
    }

    return (
      <View className=" size-full justify-center items-center mt-4 rounded-full">
        <Image source={icon} tintColor={"#151312"} className="size-5" />
        <Text className="text-secondary text-base font-semi-bold ml-2">
          {title}
        </Text>
      </View>
    );
  }
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: {
          width: "100%",
          height: "100%",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} title="Home" icon={icons.home} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} title="Profile" icon={icons.person} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          headerShown: false,
          title: "search",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} title="search" icon={icons.search} />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          headerShown: false,
          title: "Saved",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} title="Saved" icon={icons.star} />
          ),
        }}
      />
    </Tabs>
  );
}
