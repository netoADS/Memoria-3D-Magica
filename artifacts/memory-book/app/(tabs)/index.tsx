import { DayCounter } from "@/components/DayCounter";
import { HeartParticles } from "@/components/HeartParticles";
import { MemoryBook } from "@/components/MemoryBook";
import { TypewriterMessage } from "@/components/TypewriterMessage";
import { BackgroundStars } from "@/components/BackgroundStars";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const titleAnim = useRef(new Animated.Value(0)).current;
  const titleSlide = useRef(new Animated.Value(-20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(titleAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(titleSlide, {
        toValue: 0,
        duration: 1200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : insets.bottom + 84;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0010" />
      <BackgroundStars />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: topPadding + 16, paddingBottom: bottomPadding + 16 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.titleSection,
            {
              opacity: titleAnim,
              transform: [{ translateY: titleSlide }],
            },
          ]}
        >
          <Text style={styles.titleSmall}>nosso</Text>
          <Text style={styles.titleMain}>Livro de{"\n"}Memórias</Text>
          <View style={styles.titleDecor}>
            <View style={styles.titleLine} />
            <Text style={styles.titleHeart}>♥</Text>
            <View style={styles.titleLine} />
          </View>
        </Animated.View>

        <View style={styles.particleSection}>
          <HeartParticles />
          <View style={{ height: 180 }} />
        </View>

        <MemoryBook />

        <View style={styles.section}>
          <TypewriterMessage />
        </View>

        <View style={styles.section}>
          <DayCounter />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0a0010",
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 0,
  },
  titleSection: {
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  titleSmall: {
    color: "#8868a8",
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    letterSpacing: 4,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  titleMain: {
    color: "#e8e0ff",
    fontSize: 36,
    fontFamily: "Inter_700Bold",
    textAlign: "center",
    lineHeight: 44,
    textShadow: "0 0 16px #9b59d0",
  },
  titleDecor: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 14,
    width: width * 0.5,
  },
  titleLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(155, 89, 208, 0.4)",
  },
  titleHeart: {
    color: "#d94aff",
    fontSize: 16,
    textShadow: "0 0 8px #d94aff",
  },
  particleSection: {
    position: "relative",
    marginBottom: -10,
  },
  section: {
    marginTop: 8,
  },
});
