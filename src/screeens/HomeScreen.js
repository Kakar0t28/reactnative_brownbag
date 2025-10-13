import React from 'react';
import {View, SafeAreaView} from 'react-native';
import BaseText from '../components/BaseText';
import CustomButton from '../components/CustomButtons';
import {colors} from '../theme/colors';
import {showAlert} from '../utils/alertUtils';

export default function HomeScreen({navigation}) {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.backgroundLight}}>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 20,
        }}>
        <BaseText size={24} weight="bold">
          Welcome to React Native
        </BaseText>
        <BaseText size={16} color={colors.textLight} style={{marginBottom: 24}}>
          Deep Dive: Navigation + Reusable Components
        </BaseText>

        <CustomButton
          title="About"
          color={colors.primary}
          onPress={() => navigation.navigate('About')}
        />
        <CustomButton
          title="Counter App"
          color={colors.warning}
          onPress={() => navigation.navigate('Counter')}
        />
        <CustomButton
          title="Show Alert"
          color={colors.success}
          onPress={() => showAlert('Hello!', 'This is a reusable alert')}
        />
      </View>
    </SafeAreaView>
  );
}
