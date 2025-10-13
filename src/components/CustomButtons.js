import React from 'react';
import {TouchableOpacity, Text, StyleSheet} from 'react-native';
import {colors} from '../theme/colors';

export default function CustomButton({
  title,
  onPress,
  color = colors.primary,
  fullWidth = false, //  new prop (used in HomeScreen)
  small = false, //  new prop (used in CounterScreen)
  style,
  textStyle,
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: color,
          width: fullWidth ? '70%' : 'auto', // HomeScreen buttons are wide
          paddingHorizontal: small ? 12 : 20, // CounterScreen buttons are compact
          paddingVertical: small ? 8 : 12,
        },
        style,
      ]}>
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    marginVertical: 6,
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
