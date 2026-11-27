import { CAMBODIA_PROVINCES } from "@/lib/dev";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import AllProvincesDrawer from "./all-provinces-drawer";

const TOP_SIX_PROVINCES = [...CAMBODIA_PROVINCES]
  .sort((a, b) => a.sortNumber - b.sortNumber)
  .slice(0, 6);

export default function DestinationView() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View className="px-5">
      <View className="mb-4">
        <Text className="text-lg font-bold text-gray-900">
          Popular Destinations
        </Text>
        <Text className="mt-1 text-xs text-gray-500">
          Explore Cambodia&apos;s most visited destinations
        </Text>
      </View>

      <FlatList
        data={TOP_SIX_PROVINCES}
        numColumns={3}
        scrollEnabled={false}
        keyExtractor={(item) => item.value}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ gap: 12 }}
        renderItem={({ item, index }) => (
          <Pressable
            onPress={() => console.log(item.value)}
            className="flex-1 items-center justify-center rounded-2xl border border-[#E9E1CC] bg-white py-5 active:bg-[#F9F5EA]"
          >
            <View className="mb-3 h-11 w-11 items-center justify-center rounded-full bg-[#F8F3E6]">
              <Ionicons name="location" size={21} color="#B99A50" />
            </View>

            <Text
              numberOfLines={2}
              className="px-1 text-center text-xs font-bold text-gray-800"
            >
              {item.label}
            </Text>

            <View className="mt-2 h-1 w-5 rounded-full bg-[#C9A849]" />
          </Pressable>
        )}
      />

      <Pressable
        onPress={() => setIsOpen(true)}
        className="mt-4 flex-row items-center justify-center rounded-2xl border border-[#E9E1CC] bg-[#F9F6EE] py-3 active:bg-[#F1EBD9]"
      >
        <Text className="mr-2 text-sm font-bold text-[#A88A42]">
          View all provinces
        </Text>
        <Ionicons name="arrow-forward" size={16} color="#A88A42" />
      </Pressable>

      <AllProvincesDrawer isOpen={isOpen} setIsOpen={setIsOpen} />
    </View>
  );
}
