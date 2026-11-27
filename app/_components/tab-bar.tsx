import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type IoniconName = React.ComponentProps<typeof Ionicons>["name"];

const TABS: {
  name: string;
  label: string;
  icon: IoniconName;
  activeIcon: IoniconName;
}[] = [
  {
    name: "home",
    label: "Home",
    icon: "home-outline",
    activeIcon: "home",
  },
  {
    name: "guides",
    label: "Guides",
    icon: "people-outline",
    activeIcon: "people",
  },
  {
    name: "social",
    label: "Social",
    icon: "chatbox-outline",
    activeIcon: "chatbox",
  },
  {
    name: "profile",
    label: "Profile",
    icon: "person-outline",
    activeIcon: "person",
  },
];

export default function GlassTabBar() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  const activeIndex = Math.max(
    0,
    TABS.findIndex((tab) => pathname.startsWith(`/${tab.name}`)),
  );

  const [barWidth, setBarWidth] = useState(0);

  // eslint-disable-next-line react-hooks/refs
  const indicatorX = useRef(new Animated.Value(0)).current;

  const tabWidth = barWidth / TABS.length;
  const indicatorWidth = 40;

  useEffect(() => {
    if (!barWidth) return;

    Animated.spring(indicatorX, {
      toValue: tabWidth * activeIndex + (tabWidth - indicatorWidth) / 2,
      damping: 18,
      stiffness: 150,
      mass: 0.8,
      useNativeDriver: true,
    }).start();
  }, [activeIndex, barWidth, tabWidth, indicatorX]);

  return (
    <View
      className="w-full px-5"
      style={{
        paddingBottom: Math.max(insets.bottom, 8),
      }}
    >
      <View
        className="overflow-hidden rounded-[24px] border border-white/80 bg-white/90"
        style={{
          shadowColor: "#8B753D",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.12,
          shadowRadius: 10,
          elevation: 6,
        }}
      >
        <View
          className="h-[64px] flex-row items-center px-2"
          onLayout={(event) => {
            setBarWidth(event.nativeEvent.layout.width - 16);
          }}
        >
          {/* Animated teardrop indicator */}
          {barWidth > 0 && (
            <Animated.View
              pointerEvents="none"
              style={{
                position: "absolute",
                top: 5,
                left: 8,
                width: indicatorWidth,
                height: 42,
                transform: [{ translateX: indicatorX }],
                alignItems: "center",
              }}
            >
              {/* Teardrop point */}
              <View
                style={{
                  position: "absolute",
                  bottom: 0,
                  width: 13,
                  height: 13,
                  backgroundColor: "#C9A849",
                  transform: [{ rotate: "45deg" }],
                  borderRadius: 3,
                }}
              />

              {/* Gold glass bubble */}
              <View
                style={{
                  width: 40,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: "#C9A849",
                  borderWidth: 1,
                  borderColor: "#E8D69F",
                  shadowColor: "#C9A849",
                  shadowOpacity: 0.3,
                  shadowRadius: 6,
                  elevation: 4,
                }}
              />
            </Animated.View>
          )}

          {TABS.map((tab, index) => {
            const isActive = activeIndex === index;

            return (
              <Pressable
                key={tab.name}
                onPress={() => {
                  if (!isActive) {
                    router.replace(`/${tab.name}` as any);
                  }
                }}
                className="flex-1 h-full items-center justify-center"
                style={({ pressed }) => ({
                  opacity: pressed ? 0.75 : 1,
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                })}
              >
                <View className="items-center justify-center">
                  <View className="h-9 w-10 items-center justify-center">
                    <Ionicons
                      name={isActive ? tab.activeIcon : tab.icon}
                      size={21}
                      color={isActive ? "#FFFFFF" : "#929292"}
                    />
                  </View>

                  <Text
                    className={`mt-3 text-[10px] ${
                      isActive
                        ? "font-bold text-[#A88935]"
                        : "font-medium text-gray-500"
                    }`}
                  >
                    {tab.label}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}
