import { CAMBODIA_PROVINCES } from "@/lib/dev";
import { Ionicons } from "@expo/vector-icons";
import { Dispatch, SetStateAction } from "react";
import { FlatList, Modal, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
};

export default function AllProvincesDrawer({ isOpen, setIsOpen }: Props) {
  const insets = useSafeAreaInsets();

  const renderProvince = (item: (typeof CAMBODIA_PROVINCES)[number]) => (
    <Pressable
      onPress={() => {
        console.log("Selected:", item.value);
        setIsOpen(false);
      }}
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
  );

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => setIsOpen(false)}
    >
      <View className="flex-1 justify-end">
        {/* Fixed backdrop */}
        <Pressable
          onPress={() => setIsOpen(false)}
          className="absolute inset-0 bg-black/40"
        />

        {/* Drawer content */}
        <View
          style={{ paddingBottom: Math.max(insets.bottom, 20) }}
          className="max-h-[80%] rounded-t-[30px] bg-[#FAF9F6] px-5 pt-4"
        >
          <View className="mb-5 h-1.5 w-12 self-center rounded-full bg-gray-300" />

          <View className="mb-5 flex-row items-center justify-between">
            <View>
              <Text className="text-xl font-bold text-gray-900">
                All Destinations
              </Text>
              <Text className="mt-1 text-xs text-gray-500">
                Explore all 25 provinces of Cambodia
              </Text>
            </View>

            <Pressable
              onPress={() => setIsOpen(false)}
              className="h-10 w-10 items-center justify-center rounded-full bg-gray-100"
            >
              <Ionicons name="close" size={22} color="#555" />
            </Pressable>
          </View>

          <FlatList
            data={CAMBODIA_PROVINCES}
            numColumns={3}
            keyExtractor={(item) => item.value}
            columnWrapperStyle={{ gap: 12 }}
            contentContainerStyle={{ gap: 12, paddingBottom: 15 }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => renderProvince(item)}
          />
        </View>
      </View>
    </Modal>
  );
}
