import {
  Image,
  ImageResizeMode,
  ImageSource,
  ImageStyle,
  View,
} from "react-native";

type Props = {
  source: ImageSource;
  children: React.ReactNode;
  className?: string;
  imageClassName?: string;
  imageStyle?: ImageStyle;
  resizeMode?: ImageResizeMode;
  overlayColor?: string;
  onLoadEnd?: () => void;
};

export default function AppBackgroundImage({
  source,
  children,
  className = "",
  imageClassName = "",
  imageStyle,
  resizeMode = "cover",
  overlayColor,
  onLoadEnd,
}: Props) {
  return (
    <View className={`flex-1 ${className}`}>
      <Image
        source={source}
        resizeMode={resizeMode}
        className={`absolute inset-0 w-full h-full ${imageClassName}`}
        style={[imageStyle]}
        onLoadEnd={onLoadEnd}
      />

      {overlayColor && (
        <View
          className="absolute inset-0"
          style={{ backgroundColor: overlayColor }}
        />
      )}

      <View className="flex-1">{children}</View>
    </View>
  );
}
