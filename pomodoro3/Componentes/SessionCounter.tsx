import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from './TronTheme';

interface Props {
  count: number;
  maxSessions?: number;
}

export const SessionCounter: React.FC<Props> = ({ count, maxSessions = 4 }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Sesiones:</Text>
      <View style={styles.dotsContainer}>
        {Array.from({ length: maxSessions }).map((_, index) => {
          const isActive = index < count;
          return (
            <View
              key={index}
              style={[
                styles.dot,
                isActive && styles.activeDot,
              ]}
            />
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
  },
  label: {
    color: COLORS.gray,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginRight: 12,
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.grayDark,
    borderWidth: 1,
    borderColor: COLORS.gray,
  },
  activeDot: {
    backgroundColor: COLORS.cyan,
    borderColor: COLORS.cyan,
    shadowColor: COLORS.cyan,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 5,
  },
});