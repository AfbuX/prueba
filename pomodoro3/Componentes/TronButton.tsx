
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { COLORS } from './TronTheme';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  title: string;
  onPress: () => void;
  color?: string;
  variant?: 'primary' | 'secondary';
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
  disabled?: boolean;
}

export const TronButton: React.FC<Props> = ({ 
  title, 
  onPress, 
  color = COLORS.cyan,
  variant = 'primary',
  icon,
  style,
  disabled = false
}) => {
  const isPrimary = variant === 'primary';
  
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.button,
        {
          borderColor: disabled ? COLORS.grayDark : color,
          backgroundColor: isPrimary ? 'transparent' : 'transparent',
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
      activeOpacity={0.7}
    >
      {icon && (
        <Ionicons 
          name={icon} 
          size={16} 
          color={disabled ? COLORS.gray : color} 
          style={styles.icon}
        />
      )}
      <Text style={[
        styles.text,
        { color: disabled ? COLORS.gray : color }
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderWidth: 2,
    borderRadius: 4, // Bordes ligeramente redondeados estilo Tron
    marginHorizontal: 8,
    // Sombra estilo neón
    shadowColor: '#00f3ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  text: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  icon: {
    marginRight: 8,
  },
});