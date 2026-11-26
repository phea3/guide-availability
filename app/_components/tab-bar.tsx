import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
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

  return (
    <View
      className="w-full px-5"
      style={{
        paddingBottom: Math.max(insets.bottom, 12),
      }}
    >
      <View
        className="rounded-[28px] border border-white/80 bg-white/90"
        style={{
          shadowColor: "#8B753D",
          shadowOffset: { width: 0, height: 5 },
          shadowOpacity: 0.12,
          shadowRadius: 12,
          elevation: 8,
        }}
      >
        <View className="h-[76px] flex-row items-center justify-around px-3">
          {TABS.map((tab) => {
            const isActive = pathname.startsWith(`/${tab.name}`);
            const isGuide = tab.name === "guides";

            return (
              <Pressable
                key={tab.name}
                onPress={() => {
                  if (!isActive) {
                    router.replace(`/${tab.name}` as any);
                  }
                }}
                className="flex-1 items-center justify-center"
                style={({ pressed }) => ({
                  opacity: pressed ? 0.7 : 1,
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                })}
              >
                {isGuide ? (
                  <View className="items-center justify-center">
                    <View
                      className="h-12 w-12 items-center justify-center rounded-full bg-[#C9A849]"
                      style={{
                        borderWidth: 3,
                        borderColor: "#F5EBD1",
                        marginTop: -18,
                        shadowColor: "#C9A849",
                        shadowOpacity: 0.25,
                        shadowRadius: 6,
                        elevation: 5,
                      }}
                    >
                      <Ionicons
                        name={isActive ? "people" : "people-outline"}
                        size={24}
                        color="#FFFFFF"
                      />
                    </View>

                    <Text
                      className={`mt-1 text-[11px] ${
                        isActive
                          ? "font-bold text-[#A88935]"
                          : "font-medium text-gray-500"
                      }`}
                    >
                      Guides
                    </Text>
                  </View>
                ) : (
                  <View className="items-center justify-center gap-1">
                    <View
                      className={`h-9 w-12 items-center justify-center rounded-xl ${
                        isActive ? "bg-[#F8F1DF]" : ""
                      }`}
                    >
                      <Ionicons
                        name={isActive ? tab.activeIcon : tab.icon}
                        size={22}
                        color={isActive ? "#C9A849" : "#929292"}
                      />
                    </View>

                    <Text
                      className={`text-[11px] ${
                        isActive
                          ? "font-bold text-[#A88935]"
                          : "font-medium text-gray-500"
                      }`}
                    >
                      {tab.label}
                    </Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}
