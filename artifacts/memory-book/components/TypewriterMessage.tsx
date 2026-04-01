import React, { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

const MESSAGE = "Cada momento ao seu lado é uma página que quero guardar para sempre no meu coração. Você transformou minha história em algo mágico. ♥";

export function TypewriterMessage() {
  const [displayedText, setDisplayedText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const cursorAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    if (charIndex < MESSAGE.length) {
      const delay = charIndex === 0 ? 1200 : 60 + Math.random() * 40;
      const timeout = setTimeout(() => {
        setDisplayedText(MESSAGE.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, delay);
      return () => clearTimeout(timeout);
    } else {
      setIsComplete(true);
    }
  }, [charIndex]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(cursorAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(cursorAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.messageBox}>
        <Text style={styles.quoteLeft}>"</Text>
        <Text style={styles.message}>
          {displayedText}
          {!isComplete && (
            <Animated.Text style={[styles.cursor, { opacity: cursorAnim }]}>
              |
            </Animated.Text>
          )}
        </Text>
        {isComplete && <Text style={styles.quoteRight}>"</Text>}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  messageBox: {
    backgroundColor: "rgba(18, 0, 32, 0.7)",
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 2,
    borderLeftColor: "#9b59d0",
    borderTopWidth: 1,
    borderTopColor: "rgba(155, 89, 208, 0.2)",
    borderRightWidth: 1,
    borderRightColor: "rgba(155, 89, 208, 0.1)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(155, 89, 208, 0.1)",
  },
  quoteLeft: {
    color: "#9b59d0",
    fontSize: 32,
    fontFamily: "Inter_700Bold",
    lineHeight: 20,
    marginBottom: 4,
  },
  quoteRight: {
    color: "#9b59d0",
    fontSize: 32,
    fontFamily: "Inter_700Bold",
    textAlign: "right",
    lineHeight: 20,
    marginTop: 4,
  },
  message: {
    color: "#c8a8f0",
    fontSize: 15,
    lineHeight: 24,
    fontFamily: "Inter_400Regular",
    fontStyle: "italic",
  },
  cursor: {
    color: "#d94aff",
    fontWeight: "bold",
  },
});
