import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

interface Props {
  children: React.ReactNode;
}

/**
 * Wraps a screen with a subtle fade-in on mount.
 * Combined with expo-router's slide_from_right, this gives a smooth
 * slide + fade entrance that feels polished.
 */
export default function ScreenWrapper({ children }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 220,
      delay: 60,           // slight delay so the slide starts first
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={[styles.wrapper, { opacity }]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1 },
});
