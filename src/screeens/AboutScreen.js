import React from 'react';
import {SafeAreaView} from 'react-native';
import BaseText from '../components/BaseText';
import {colors} from '../theme/colors';

export default function AboutScreen() {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.backgroundYellow,
      }}>
      <BaseText size={24} weight="bold">
        About Screen
      </BaseText>
      <BaseText size={16} color={colors.textLight}>
        This shows how we navigate between screens
      </BaseText>
    </SafeAreaView>
  );
}
