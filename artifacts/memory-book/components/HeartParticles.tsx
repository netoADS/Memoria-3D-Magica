import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, StyleSheet, View } from "react-native";

const { width } = Dimensions.get("window");

interface Particle {
  x: Animated.Value;
  y: Animated.Value;
  opacity: Animated.Value;
  scale: Animated.Value;
  startX: number;
}

const PARTICLE_COUNT = 18;
const HEART_CHAR = "♥";

function createParticle(index: number): Particle {
  const startX = (Math.random() * width * 0.8) + width * 0.1;
  return {
    x: new Animated.Value(startX),
    y: new Animated.Value(0),
    opacity: new Animated.Value(0),
    scale: new Animated.Value(0.3 + Math.random() * 0.7),
    startX,
  };
}

export function HeartParticles() {
  const particles = useRef<Particle[]>(
    Array.from({ length: PARTICLE_COUNT }, (_, i) => createParticle(i))
  ).current;

  useEffect(() => {
    const animations = particles.map((p, i) => {
      const delay = (i / PARTICLE_COUNT) * 3000;
      const duration = 3500 + Math.random() * 2000;
      const driftX = (Math.random() - 0.5) * 80;

      const loop = Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.parallel([
            Animated.timing(p.opacity, {
              toValue: 0.9,
              duration: 600,
              useNativeDriver: true,
            }),
            Animated.timing(p.y, {
              toValue: -180,
              duration,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(p.x, {
                toValue: p.startX + driftX,
                duration: duration / 2,
                useNativeDriver: true,
              }),
              Animated.timing(p.x, {
                toValue: p.startX + driftX * 1.5,
                duration: duration / 2,
                useNativeDriver: true,
              }),
            ]),
          ]),
          Animated.timing(p.opacity, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.parallel([
            Animated.timing(p.y, { toValue: 0, duration: 0, useNativeDriver: true }),
            Animated.timing(p.x, { toValue: p.startX, duration: 0, useNativeDriver: true }),
          ]),
        ])
      );
      return loop;
    });

    const master = Animated.parallel(animations);
    master.start();
    return () => master.stop();
  }, []);

  const colors = ["#d94aff", "#c77dff", "#e879f9", "#a855f7", "#f0abfc", "#7c3aed"];

  return (
    <View style={styles.container} pointerEvents="none">
      {particles.map((p, i) => {
        const color = colors[i % colors.length];
        const size = 10 + Math.random() * 12;
        return (
          <Animated.Text
            key={i}
            style={[
              styles.heart,
              {
                color,
                fontSize: size,
                opacity: p.opacity,
                transform: [
                  { translateX: p.x },
                  { translateY: p.y },
                  { scale: p.scale },
                ],
                textShadow: `0 0 8px ${color}`,
              },
            ]}
          >
            {HEART_CHAR}
          </Animated.Text>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 200,
    overflow: "hidden",
    zIndex: 10,
  },
  heart: {
    position: "absolute",
    bottom: 0,
  },
});
