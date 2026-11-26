import { AntDesign, Ionicons } from "@expo/vector-icons";
import React from "react";
import { View } from "react-native";

type IoniconName = React.ComponentProps<typeof Ionicons>["name"];
type AntDesignName = React.ComponentProps<typeof AntDesign>["name"];

type Props = {
  name: IoniconName | AntDesignName;
  family?: "ionicons" | "antdesign";
  size?: number;
  color?: string;

  // Container
  container?: boolean;
  containerSize?: number;
  backgroundColor?: string;
  borderRadius?: number;
  containerClassName?: string;
};

export default function AppIcon({
  name,
  family = "ionicons",
  size = 22,
  color = "#B68A2E",
  container = false,
  containerSize = 48,
  backgroundColor = "#FEF3C7",
  borderRadius = 16,
  containerClassName = "",
}: Props) {
  const Icon = family === "antdesign" ? AntDesign : Ionicons;

  const icon = <Icon name={name as any} size={size} color={color} />;

  if (!container) return icon;

  return (
    <View
      className={`items-center justify-center ${containerClassName}`}
      style={{
        width: containerSize,
        height: containerSize,
        backgroundColor,
        borderRadius,
      }}
    >
      {icon}
    </View>
  );
}
