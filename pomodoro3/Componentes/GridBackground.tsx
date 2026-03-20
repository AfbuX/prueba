import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const GridBackground = () => {
  const gridPosition = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animación infinita del grid
    const animation = Animated.loop(
      Animated.timing(gridPosition, {
        toValue: 50,
        duration: 20000, // 20 segundos por ciclo
        useNativeDriver: true,
      })
    );
    animation.start();

    return () => animation.stop();
  }, []);

  // Interpolación para mover el background
  const translateY = gridPosition.interpolate({
    inputRange: [0, 50],
    outputRange: [0, 50],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.grid,
          {
            transform: [{ translateY }],
          },
        ]}
      />
      {/* Líneas horizontales */}
      <View style={styles.horizontalLines}>
        {Array.from({ length: 20 }).map((_, i) => (
          <View
            key={`h-${i}`}
            style={[
              styles.lineH,
              { top: i * 50 },
            ]}
          />
        ))}
      </View>
      {/* Líneas verticales */}
      <View style={styles.verticalLines}>
        {Array.from({ length: 10 }).map((_, i) => (
          <View
            key={`v-${i}`}
            style={[
              styles.lineV,
              { left: i * 50 },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  grid: {
    ...StyleSheet.absoluteFillObject,
  },
  horizontalLines: {
    ...StyleSheet.absoluteFillObject,
  },
  verticalLines: {
    ...StyleSheet.absoluteFillObject,
  },
  lineH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(0, 243, 255, 0.03)',
  },
  lineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(0, 243, 255, 0.03)',
  },
});