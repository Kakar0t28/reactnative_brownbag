import React, {useState} from 'react';
import {SafeAreaView, View} from 'react-native';
import BaseText from '../components/BaseText';
import CustomButton from '../components/CustomButtons';
import {colors} from '../theme/colors';

export default function CounterScreen() {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <BaseText size={24} weight="bold">
        Counter App
      </BaseText>
      <BaseText size={20} color={colors.textLight} style={{marginVertical: 20}}>
        Count: {count}
      </BaseText>

      <View style={{flexDirection: 'row', justifyContent: 'center', gap: 12}}>
        <CustomButton
          title="−"
          color={colors.danger}
          onPress={() => setCount(Math.max(0, count - 1))}
        />
        <CustomButton
          title="Increase"
          color={colors.primary}
          onPress={() => setCount(count + 1)}
        />
        <CustomButton
          title="Reset"
          color={colors.success}
          onPress={() => setCount(0)}
        />
      </View>
    </SafeAreaView>
  );
}
