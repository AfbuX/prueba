import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Platform } from 'react-native';
import { COLORS, MODES, ModeType } from './TronTheme';

interface Props {
  currentMode: ModeType;
  onModeChange: (mode: ModeType) => void;
}

export const ModeSelector: React.FC<Props> = ({ currentMode, onModeChange }) => {
  const modes: { key: ModeType; label: string }[] = [
    { key: 'pomodoro', label: 'Pomodoro' },
    { key: 'short', label: 'Descanso Corto' },
    { key: 'long', label: 'Descanso Largo' },
  ];

  return (
    <View style={styles.container}>
      {modes.map((mode) => {
        const isActive = currentMode === mode.key;
        const modeColor = MODES[mode.key].color;
        
        return (
          <TouchableOpacity
            key={mode.key}
            onPress={() => onModeChange(mode.key)}
            style={styles.buttonContainer}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.text,
                isActive 
                  ? { 
                      color: modeColor, 
                      textShadowColor: modeColor,
                      textShadowOffset: { width: 0, height: 0 },
                      textShadowRadius: 10,
                    } 
                  : { color: COLORS.gray }
              ]}
            >
              {mode.label}
            </Text>
            
            {/* Indicador activo (línea debajo) */}
            {isActive && (
              <View 
                style={[
                  styles.indicator, 
                  { 
                    backgroundColor: modeColor,
                    // Sombra iOS
                    shadowColor: modeColor,
                    shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 0.8,
                    shadowRadius: 8,
                    // Sombra Android
                    elevation: 5,
                  }
                ]} 
              />
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    flexWrap: 'wrap',
  },
  buttonContainer: {
    alignItems: 'center',
    marginHorizontal: 12,
    marginVertical: 8,
    paddingVertical: 8,
    minWidth: 100, // Asegura espacio suficiente para el indicador
  },
  text: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    width: '60%',
    height: 2,
    borderRadius: 1,
  },
});