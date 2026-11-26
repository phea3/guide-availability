import { UserCheck, UserRoundPlus, UserRoundX } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

export default function SwitchButtonView({
  activeView,
  setActiveView,
}: {
  activeView: "friend" | "request" | "blocked";
  setActiveView: (view: "friend" | "request" | "blocked") => void;
}) {
  const isFriend = activeView === "friend";
  const isRequest = activeView === "request";
  const isBlocked = activeView === "blocked";

  return (
    <View className="mx-4 mt-4 rounded-2xl bg-stone-100 p-1.5 flex-row">
      <Pressable
        onPress={() => setActiveView("friend")}
        accessibilityRole="tab"
        accessibilityState={{ selected: isFriend }}
        className={`flex-1 flex-row items-center justify-center gap-2 rounded-xl py-3 ${
          isFriend ? "bg-white " : "bg-transparent"
        }`}
      >
        <UserCheck size={18} color={isFriend ? "#7e5f03" : "#78716c"} />
        <Text
          className={`text-sm font-semibold ${
            isFriend ? "text-[#7e5f03]" : "text-stone-500"
          }`}
        >
          Friends
        </Text>
      </Pressable>

      <Pressable
        onPress={() => setActiveView("request")}
        accessibilityRole="tab"
        accessibilityState={{ selected: isRequest }}
        className={`flex-1 flex-row items-center justify-center gap-2 rounded-xl py-3 ${
          isRequest ? "bg-white " : "bg-transparent"
        }`}
      >
        <UserRoundPlus size={18} color={isRequest ? "#7e5f03" : "#78716c"} />
        <Text
          className={`text-sm font-semibold ${
            isRequest ? "text-[#7e5f03]" : "text-stone-500"
          }`}
        >
          Requests
        </Text>
      </Pressable>

      <Pressable
        onPress={() => setActiveView("blocked")}
        accessibilityRole="tab"
        accessibilityState={{ selected: isBlocked }}
        className={`flex-1 flex-row items-center justify-center gap-2 rounded-xl py-3 ${
          isBlocked ? "bg-white " : "bg-transparent"
        }`}
      >
        <UserRoundX size={18} color={isBlocked ? "#7e5f03" : "#78716c"} />
        <Text
          className={`text-sm font-semibold ${
            isBlocked ? "text-[#7e5f03]" : "text-stone-500"
          }`}
        >
          Blocked
        </Text>
      </Pressable>
    </View>
  );
}
