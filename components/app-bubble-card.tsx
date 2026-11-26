import { useState } from "react";
import { View } from "react-native";

type Bubble = {
  id: number;
  size: number;
  top: `${number}%`;
  left: `${number}%`;
  opacity: number;
};

export function GlassBubbles() {
  const [bubbles] = useState<Bubble[]>(() =>
    Array.from({ length: 10 }, (_, i) => ({
      id: i,
      size: Math.floor(Math.random() * 20) + 7,
      top: `${Math.random() * 85}%`,
      left: `${Math.random() * 95}%`,
      opacity: Math.random() * 0.2 + 0.15,
    })),
  );

  return (
    <View
      pointerEvents="none"
      className="absolute inset-0 overflow-hidden rounded-2xl"
    >
      {bubbles.map((bubble) => (
        <View
          key={bubble.id}
          style={{
            position: "absolute",
            width: bubble.size,
            height: bubble.size,
            top: bubble.top,
            left: bubble.left,
            borderRadius: 999,
            backgroundColor:
              bubble.id % 2 === 0
                ? "rgba(201,168,73,0.18)"
                : "rgba(255,255,255,0.9)",
            borderWidth: 1,
            borderColor: "rgba(201,168,73,0.2)",
            opacity: bubble.opacity,
          }}
        />
      ))}
    </View>
  );
}
