import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  Platform,
  PanResponder,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
const BOOK_WIDTH = width * 0.88;
const PAGE_TOP_WIDTH = BOOK_WIDTH * 0.72;
const PAGE_HEIGHT = BOOK_WIDTH * 1.26;

interface Memory {
  id: number;
  title: string;
  subtitle: string;
  color: string;
  accentColor: string;
  imagePath?: any;
}

const MEMORIES: Memory[] = [
  {
    id: 1,
    title: "Nosso Primeiro Encontro",
    subtitle: "O dia em que tudo começou",
    color: "#2d004a",
    accentColor: "#9b59d0",
    imagePath: require("@/assets/images/cover.png"),
  },
  {
    id: 2,
    title: "Momentos Mágicos",
    subtitle: "Cada sorriso que você me deu",
    color: "#1a0030",
    accentColor: "#7c3aed",
    imagePath: require("@/assets/images/memory1.png"),
  },
  {
    id: 3,
    title: "Ao Seu Lado",
    subtitle: "Onde eu sempre quero estar",
    color: "#200040",
    accentColor: "#c77dff",
    imagePath: require("@/assets/images/memory2.png"),
  },
  {
    id: 4,
    title: "Nosso Universo",
    subtitle: "Criado só para nós dois",
    color: "#0d0020",
    accentColor: "#a855f7",
    imagePath: require("@/assets/images/memory3.png"),
  },
];

function TrapezoidPage({
  memory,
  opacity,
  translateX,
  scale,
  isActive,
}: {
  memory: Memory;
  opacity: Animated.AnimatedInterpolation<number>;
  translateX: Animated.AnimatedInterpolation<number>;
  scale: Animated.AnimatedInterpolation<number>;
  isActive: boolean;
}) {
  const topInset = (BOOK_WIDTH - PAGE_TOP_WIDTH) / 2;

  return (
    <Animated.View
      style={[
        styles.pageWrapper,
        {
          opacity,
          transform: [{ translateX }, { scale }],
        },
      ]}
    >
      <View
        style={[
          styles.page,
          {
            backgroundColor: memory.color,
            borderColor: memory.accentColor,
          },
        ]}
      >
        <View
          style={[
            styles.trapezoidTop,
            {
              borderBottomColor: memory.accentColor + "44",
              marginHorizontal: topInset,
            },
          ]}
        />

        {memory.imagePath && (
          <View style={styles.imageContainer}>
            <Image
              source={memory.imagePath}
              style={styles.memoryImage}
              resizeMode="cover"
            />
            <View
              style={[
                styles.imageOverlay,
                { backgroundColor: memory.color + "88" },
              ]}
            />
          </View>
        )}

        <View style={styles.pageContent}>
          <View
            style={[
              styles.pageDecorLine,
              { backgroundColor: memory.accentColor },
            ]}
          />
          <Text
            style={[styles.pageTitle, { color: "#e8e0ff" }]}
            numberOfLines={2}
          >
            {memory.title}
          </Text>
          <Text style={[styles.pageSubtitle, { color: memory.accentColor }]}>
            {memory.subtitle}
          </Text>
          <View style={styles.pageFooter}>
            <Text style={[styles.pageNumber, { color: memory.accentColor + "99" }]}>
              {memory.id.toString().padStart(2, "0")}
            </Text>
            <View
              style={[
                styles.pageDecorDot,
                { backgroundColor: memory.accentColor },
              ]}
            />
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

export function MemoryBook() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const flipAnim = useRef(new Animated.Value(0)).current;
  const bookOpenAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(bookOpenAnim, {
      toValue: 1,
      tension: 40,
      friction: 8,
      useNativeDriver: true,
    }).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const goToPage = useCallback(
    (direction: "next" | "prev") => {
      if (isAnimating) return;
      const next =
        direction === "next"
          ? Math.min(currentIndex + 1, MEMORIES.length - 1)
          : Math.max(currentIndex - 1, 0);
      if (next === currentIndex) return;

      setIsAnimating(true);
      const toValue = direction === "next" ? 1 : -1;

      Animated.timing(flipAnim, {
        toValue,
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        setCurrentIndex(next);
        flipAnim.setValue(0);
        setIsAnimating(false);
      });
    },
    [currentIndex, isAnimating, flipAnim]
  );

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > 10,
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < -50) {
          goToPage("next");
        } else if (gestureState.dx > 50) {
          goToPage("prev");
        }
      },
    })
  ).current;

  const translateX = flipAnim.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: [BOOK_WIDTH * 0.3, 0, -BOOK_WIDTH * 0.3],
  });

  const opacity = flipAnim.interpolate({
    inputRange: [-1, -0.5, 0, 0.5, 1],
    outputRange: [0, 0, 1, 0, 0],
  });

  const scale = flipAnim.interpolate({
    inputRange: [-1, -0.5, 0, 0.5, 1],
    outputRange: [0.85, 0.9, 1, 0.9, 0.85],
  });

  const bookScale = bookOpenAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.7, 1],
  });

  const bookOpacity = bookOpenAnim;

  const glowShadow = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [6, 18],
  });

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <Animated.View
        style={[
          styles.bookContainer,
          {
            opacity: bookOpacity,
            transform: [{ scale: bookScale }],
          },
        ]}
      >
        <Animated.View
          style={[
            styles.bookShadow,
            {
              shadowRadius: glowShadow,
            },
          ]}
        >
          <TrapezoidPage
            memory={MEMORIES[currentIndex]}
            opacity={opacity}
            translateX={translateX}
            scale={scale}
            isActive
          />
        </Animated.View>
      </Animated.View>

      <View style={styles.navigation}>
        <TouchableOpacity
          style={[
            styles.navButton,
            currentIndex === 0 && styles.navButtonDisabled,
          ]}
          onPress={() => goToPage("prev")}
          disabled={currentIndex === 0 || isAnimating}
        >
          <Text style={styles.navArrow}>‹</Text>
        </TouchableOpacity>

        <View style={styles.dots}>
          {MEMORIES.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === currentIndex ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.navButton,
            currentIndex === MEMORIES.length - 1 && styles.navButtonDisabled,
          ]}
          onPress={() => goToPage("next")}
          disabled={currentIndex === MEMORIES.length - 1 || isAnimating}
        >
          <Text style={styles.navArrow}>›</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 8,
  },
  bookContainer: {
    width: BOOK_WIDTH,
    alignItems: "center",
  },
  bookShadow: {
    borderRadius: 16,
    elevation: 16,
    boxShadow: "0 4px 18px rgba(155,89,208,0.7)",
  },
  pageWrapper: {
    width: BOOK_WIDTH,
  },
  page: {
    width: BOOK_WIDTH,
    height: PAGE_HEIGHT,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    position: "relative",
  },
  trapezoidTop: {
    height: 6,
    borderBottomWidth: 1,
    marginBottom: 0,
  },
  imageContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  memoryImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  imageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  pageContent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    paddingBottom: 28,
    backgroundColor: "rgba(10, 0, 16, 0.75)",
    borderTopWidth: 1,
    borderTopColor: "rgba(155, 89, 208, 0.2)",
  },
  pageDecorLine: {
    height: 2,
    width: 40,
    borderRadius: 1,
    marginBottom: 12,
    opacity: 0.8,
  },
  pageTitle: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    marginBottom: 6,
    textShadow: "0 0 8px #9b59d0",
  },
  pageSubtitle: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    fontStyle: "italic",
    opacity: 0.9,
    letterSpacing: 0.5,
  },
  pageFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 14,
  },
  pageNumber: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    letterSpacing: 2,
  },
  pageDecorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    opacity: 0.7,
  },
  navigation: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    gap: 16,
  },
  navButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(155, 89, 208, 0.2)",
    borderWidth: 1,
    borderColor: "rgba(155, 89, 208, 0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  navButtonDisabled: {
    opacity: 0.3,
  },
  navArrow: {
    color: "#c77dff",
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    marginTop: -2,
  },
  dots: {
    flexDirection: "row",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    backgroundColor: "#9b59d0",
    boxShadow: "0 0 4px #9b59d0",
    elevation: 4,
  },
  dotInactive: {
    backgroundColor: "rgba(155, 89, 208, 0.3)",
  },
});
