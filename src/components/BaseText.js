import React from 'react';
import {Text, StyleSheet} from 'react-native';
import {colors} from '../theme/colors';

export default function BaseText({
  children,
  size = 16,
  weight = 'normal',
  color = colors.textDark,
  style,
}) {
  return (
    <Text
      style={[styles.text, {fontSize: size, fontWeight: weight, color}, style]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {textAlign: 'center'},
});
