import AppBackgroundImage from "@/components/app-background-image";
import { GlassBubbles } from "@/components/app-bubble-card";
import DestinationView from "@/components/destination-view";
import { useGetGuide } from "@/hook/use-all-guide";
import useCheckUserNotCompletedProfile from "@/hook/use-check-user-not-completed-profile";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";

const heroSlides = [
  {
    id: "1",
    title: "Collaborate Seamlessly",
    subtitle:
      "Guides and agents manage schedules together with real-time availability calendars.",
    photo: require("../assets/images/image1.png"),
  },
  {
    id: "2",
    title: "Smart Scheduling Interface",
    subtitle:
      "Easily view, edit, and confirm bookings with a clean, intuitive dashboard for both sides.",
    photo: require("../assets/images/image2.png"),
  },
  {
    id: "3",
    title: "Effortless Time Management",
    subtitle:
      "Organize tours, set appointments, and track availability — all in one streamlined app.",
    photo: require("../assets/images/image3.png"),
  },
];

export default function Home() {
  useCheckUserNotCompletedProfile();
  const [currentSlide, setCurrentSlide] = useState(0);

  const { data: guides, refetch, isRefetching } = useGetGuide();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const slide = heroSlides[currentSlide];

  return (
    <AppBackgroundImage
      source={require("../assets/images/pattern-background.png")}
      resizeMode="cover"
      className="flex-1 justify-center align-middle "
    >
      <View className="absolute inset-0 bg-white/90" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={async () => {
              await refetch();
            }}
          />
        }
      >
        <Image
          source={require("../assets/images/trimmed-image.png")}
          className="w-1/3 h-8 mt-4 object-contain left-6"
        />
        {/* <AppBackgroundImage
          source={slide.photo}
          className="h-56 justify-end items-start p-2 m-6 rounded-2xl overflow-hidden"
        >
          <View className="bg-black/50 p-4 rounded-xl">
            <Text className="text-lg font-extrabold text-white">
              {slide.title}
            </Text>
          </View>
        </AppBackgroundImage> */}

        <Text className="text-2xl font-bold text-black px-6 mt-8 mb-4">
          Recently Guides
        </Text>
        <View className="px-4">
          <FlatList
            data={guides}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Link
                href={{
                  pathname: "/guides/[id]",
                  params: { id: item.id },
                }}
                asChild
              >
                <Pressable className="bg-white/70 border border-white/90 rounded-2xl p-4 w-56 mr-4 ">
                  <GlassBubbles />

                  <Image
                    source={
                      item.imageUrl
                        ? { uri: item.imageUrl }
                        : require("../assets/images/profile.jpg")
                    }
                    className="w-full h-28 rounded-xl mb-2"
                  />

                  <Text className="font-bold text-lg text-black">
                    {item.fullName}
                  </Text>
                  <Text className="text-gray-700">Status: Available</Text>
                  <Text className="text-gray-500">
                    Languages: {"Not specified"}
                  </Text>
                </Pressable>
              </Link>
            )}
          />
        </View>

        {/* <Text className="text-2xl font-bold text-black px-6 mt-8 mb-4">
          Destinations
        </Text> */}
        {/* <TopGuide /> */}
        <View className="mt-4">
          <DestinationView />
        </View>
      </ScrollView>
    </AppBackgroundImage>
  );
}
