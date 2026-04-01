import React, { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

const START_DATE = new Date("2025-01-04T00:00:00");

function getDaysTogether(): number {
  const now = new Date();
  const diff = now.getTime() - START_DATE.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function DayCounter() {
  const [days, setDays] = useState(getDaysTogether());
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const interval = setInterval(() => setDays(getDaysTogether()), 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 1],
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.card, { opacity: glowOpacity }]}>
        <Text style={styles.label}>juntos há</Text>
        <View style={styles.numberRow}>
          <Text style={styles.number}>{days}</Text>
          <Text style={styles.unit}>dias</Text>
        </View>
        <Text style={styles.since}>desde 4 de janeiro</Text>
        <View style={styles.hearts}>
          <Text style={styles.heartText}>♥ ♥ ♥</Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: "rgba(30, 0, 53, 0.85)",
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 32,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(155, 89, 208, 0.4)",
    elevation: 8,
    boxShadow: "0 0 16px rgba(155,89,208,0.5)",
    width: "100%",
  },
  label: {
    color: "#c77dff",
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    letterSpacing: 3,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  numberRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 6,
  },
  number: {
    color: "#e8e0ff",
    fontSize: 52,
    fontFamily: "Inter_700Bold",
    textShadow: "0 0 20px #9b59d0",
    lineHeight: 60,
  },
  unit: {
    color: "#c77dff",
    fontSize: 18,
    fontFamily: "Inter_500Medium",
    marginBottom: 8,
  },
  since: {
    color: "#8868a8",
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    letterSpacing: 1,
    marginTop: 2,
  },
  hearts: {
    marginTop: 8,
  },
  heartText: {
    color: "#d94aff",
    fontSize: 14,
    letterSpacing: 4,
    textShadow: "0 0 10px #d94aff",
  },
});
