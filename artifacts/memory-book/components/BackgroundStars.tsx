import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, StyleSheet, View } from "react-native";

const { width, height } = Dimensions.get("window");
const STAR_COUNT = 60;

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: Animated.Value;
  delay: number;
}

export function BackgroundStars() {
  const stars = useRef<Star[]>(
    Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 1 + Math.random() * 2.5,
      opacity: new Animated.Value(Math.random() * 0.5 + 0.1),
      delay: Math.random() * 4000,
    }))
  ).current;

  useEffect(() => {
    const animations = stars.map((star) => {
      const maxOpacity = 0.3 + Math.random() * 0.6;
      return Animated.loop(
        Animated.sequence([
          Animated.delay(star.delay),
          Animated.timing(star.opacity, {
            toValue: maxOpacity,
            duration: 1500 + Math.random() * 1500,
            useNativeDriver: true,
          }),
          Animated.timing(star.opacity, {
            toValue: 0.1,
            duration: 1500 + Math.random() * 1500,
            useNativeDriver: true,
          }),
        ])
      );
    });

    const master = Animated.parallel(animations);
    master.start();
    return () => master.stop();
  }, []);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {stars.map((star, i) => {
        const isPurple = i % 5 === 0;
        return (
          <Animated.View
            key={i}
            style={[
              styles.star,
              {
                left: star.x,
                top: star.y,
                width: star.size,
                height: star.size,
                borderRadius: star.size / 2,
                backgroundColor: isPurple ? "#c77dff" : "#e8e0ff",
                opacity: star.opacity,
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  star: {
    position: "absolute",
  },
});
