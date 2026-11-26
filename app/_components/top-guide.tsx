import { GlassBubbles } from "@/components/app-bubble-card";
import { useTopGuide } from "@/hook/use-top-guide";
import { Image, Text, View } from "react-native";

export default function TopGuide() {
  const { data: guides } = useTopGuide();

  if (!guides?.length) return null;

  return (
    <View className="mt-4">
      <Text className="mb-3 px-5 text-lg font-bold text-gray-900">
        Top Guides
      </Text>

      {guides.slice(0, 5).map((guide, index) => (
        <View
          key={guide.id}
          className="relative mx-5 mb-3 flex-row items-center overflow-hidden rounded-2xl bg-white/70 border border-white/90 p-3"
        >
          <GlassBubbles />

          {/* Guide avatar */}
          <View className="z-10 h-12 w-12 overflow-hidden rounded-full border border-white/80 bg-white/60">
            {guide.imageUrl ? (
              <Image
                source={{ uri: guide.imageUrl }}
                className="h-full w-full"
                resizeMode="cover"
              />
            ) : (
              <View className="h-full w-full items-center justify-center">
                <Text className="text-lg font-bold text-[#C9A849]">
                  {guide.fullName?.charAt(0)?.toUpperCase() || "G"}
                </Text>
              </View>
            )}
          </View>

          {/* Guide information */}
          <View className="z-10 ml-3 flex-1">
            <Text className="font-semibold text-gray-900" numberOfLines={1}>
              {guide.fullName}
            </Text>

            <Text className="mt-1 text-sm text-gray-500">
              {guide.availableDaysCount ?? 0} available days
            </Text>
          </View>

          {/* Ranking */}
          <View className="z-10 h-8 w-8 items-center justify-center rounded-full border border-[#C9A849]/30 bg-white/50">
            <Text className="text-xs font-bold text-[#B39445]">
              {index + 1}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}
