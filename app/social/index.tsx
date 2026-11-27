import AppBackgroundImage from "@/components/app-background-image";
import { GlassBubbles } from "@/components/app-bubble-card";
import AuthenticationModal from "@/components/authentication";
import { useAllFriend } from "@/hook/use-all-friend";
import useCheckUserNotCompletedProfile from "@/hook/use-check-user-not-completed-profile";
import { useAuth } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { useState } from "react";
import { FlatList, Image, Pressable, Text, View } from "react-native";
import SwitchButtonView from "./_components/switch-button-view";

export default function Guides() {
  useCheckUserNotCompletedProfile();
  const [activeView, setActiveView] = useState<
    "friend" | "request" | "blocked"
  >("friend");

  const { userId } = useAuth();

  const { data: user, refetch, isRefetching } = useAllFriend(userId || "");

  if (!user) return null;

  return (
    <>
      <AppBackgroundImage
        source={require("../../assets/images/pattern-background.png")}
        resizeMode="cover"
        className="flex-1 "
      >
        <View className="absolute inset-0 bg-white/90" />

        <FlatList
          data={user.friends}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
          refreshing={isRefetching}
          onRefresh={refetch}
          ListHeaderComponent={
            <>
              <View className="px-5 pb-5 pt-8">
                <Text className="text-3xl font-bold text-gray-900">Social</Text>
                <Text className="mt-2 text-base text-gray-500">
                  Discover new people.
                </Text>
              </View>

              <SwitchButtonView
                activeView={activeView}
                setActiveView={setActiveView}
              />
            </>
          }
          renderItem={({ item, index }) => (
            <Link
              href={{
                pathname: "/social/[id]",
                params: { id: item.id },
              }}
              asChild
            >
              <Pressable
                className="mx-4 mb-3 flex-row items-center rounded-2xl bg-white/70 border border-white/90 p-4"
                accessibilityRole="button"
                accessibilityLabel={`View guide ${item.fullName || item.username || ""}`}
              >
                <GlassBubbles />
                <Image
                  source={
                    item.imageUrl
                      ? { uri: item.imageUrl }
                      : require("../../assets/images/profile.jpg")
                  }
                  className="h-16 w-16 rounded-full bg-stone-100"
                  resizeMode="cover"
                />

                <View className="ml-4 flex-1 justify-center">
                  <Text
                    className="text-base font-bold text-gray-900"
                    numberOfLines={1}
                  >
                    {item.fullName || "Unnamed Guide"}
                  </Text>

                  {item.username ? (
                    <Text
                      className="mt-1 text-sm text-gray-500"
                      numberOfLines={1}
                    >
                      @{item.username}
                    </Text>
                  ) : null}

                  {item.status ? (
                    <View className="mt-2 self-start rounded-full bg-emerald-50 px-2.5 py-1">
                      <Text className="text-xs font-medium text-emerald-700">
                        {item.status}
                      </Text>
                    </View>
                  ) : null}
                </View>

                <View className="ml-2 h-9 w-9 items-center justify-center rounded-full bg-stone-50">
                  <Ionicons name="chevron-forward" size={18} color="#7e5f03" />
                </View>
              </Pressable>
            </Link>
          )}
          ListEmptyComponent={
            <View className="items-center px-8 py-12">
              <View className="mb-4 h-16 w-16 items-center justify-center rounded-full bg-stone-100">
                <Ionicons name="people-outline" size={30} color="#a8a29e" />
              </View>

              <Text className="text-base font-semibold text-gray-800">
                No people yet
              </Text>

              <Text className="mt-2 text-center text-sm text-gray-500">
                Available people will appear here.
              </Text>
            </View>
          }
        />
      </AppBackgroundImage>

      <AuthenticationModal />
    </>
  );
}
