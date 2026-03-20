import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { COLORS } from './TronTheme';

const { width } = Dimensions.get('window');
const CIRCLE_RADIUS = 90;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

interface Props {
  time: number;
  totalTime: number;
  color: string;
  label: string;
  isRunning: boolean;
}

export const TronTimer: React.FC<Props> = ({ 
  time, 
  totalTime, 
  color, 
  label,
  isRunning 
}) => {
  // Calcular progreso del anillo
  const progress = time / totalTime;
  const strokeDashoffset = CIRCLE_CIRCUMFERENCE * (1 - progress);

  // Formatear tiempo
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  const displayTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return (
    <View style={styles.container}>
      {/* SVG Anillo de progreso */}
      <Svg width={width * 0.7} height={width * 0.7} viewBox="0 0 200 200" style={styles.svg}>
        {/* Círculo base (fondo) */}
        <Circle
          cx="100"
          cy="100"
          r={CIRCLE_RADIUS}
          fill="none"
          stroke={COLORS.darkBlue}
          strokeWidth="4"
        />
        {/* Círculo de progreso */}
        <Circle
          cx="100"
          cy="100"
          r={CIRCLE_RADIUS}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={CIRCLE_CIRCUMFERENCE}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-90, 100, 100)" // Rotar para que inicie arriba
        />
      </Svg>

      {/* Contenido centrado */}
      <View style={styles.content}>
        <Text style={[
          styles.timeText, 
          { color, textShadowColor: color },
          isRunning && styles.pulse
        ]}>
          {displayTime}
        </Text>
        <Text style={styles.label}>{label}</Text>
      </View>

      {/* Esquinas decorativas */}
      <View style={[styles.corner, styles.cornerTL, { borderColor: color }]} />
      <View style={[styles.corner, styles.cornerTR, { borderColor: color }]} />
      <View style={[styles.corner, styles.cornerBL, { borderColor: color }]} />
      <View style={[styles.corner, styles.cornerBR, { borderColor: color }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width * 0.7,
    height: width * 0.7,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
  },
  svg: {
    position: 'absolute',
  },
  content: {
    alignItems: 'center',
    zIndex: 10,
  },
  timeText: {
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: 2,
    // Sombra de texto estilo neón
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  pulse: {
    opacity: 0.8,
  },
  label: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 8,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  corner: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderWidth: 2,
    opacity: 0.5,
  },
  cornerTL: {
    top: 10,
    left: 10,
    borderLeftWidth: 2,
    borderTopWidth: 2,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  cornerTR: {
    top: 10,
    right: 10,
    borderRightWidth: 2,
    borderTopWidth: 2,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  cornerBL: {
    bottom: 10,
    left: 10,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  cornerBR: {
    bottom: 10,
    right: 10,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
});