import React, {useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Button,
  StyleSheet,
  Alert,
} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

// --------------------
// Session 1: Counter App
// --------------------
function CounterScreen() {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Hello React Native</Text>
        <Text style={styles.counter}>Count: {count}</Text>

        <View style={styles.row}>
          <Button title="−" onPress={() => setCount(Math.max(0, count - 1))} />
          <View style={{width: 12}} />
          <Button title="Increase" onPress={() => setCount(count + 1)} />
          <View style={{width: 12}} />
          <Button title="Reset" onPress={() => setCount(0)} />
        </View>
      </View>
    </SafeAreaView>
  );
}

// --------------------
// Session 2: Home Screen
// --------------------
function HomeScreen({navigation}) {
  return (
    <View style={[styles.container, {backgroundColor: '#f5f9ff'}]}>
      <Text style={styles.title}>Welcome to Session 2</Text>
      <Text style={styles.subtitle}>Deep Dive: Navigation + Native APIs</Text>

      <View style={styles.buttonContainer}>
        <Button
          title="About"
          color="#007AFF"
          onPress={() => navigation.navigate('About')}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Counter App"
          color="#FF9500"
          onPress={() => navigation.navigate('Counter')}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Show Alert"
          color="#34C759"
          onPress={() =>
            Alert.alert('Hello!', 'This is a native alert example')
          }
        />
      </View>
    </View>
  );
}

// --------------------
// Session 2: About Screen
// --------------------
function AboutScreen() {
  return (
    <View style={[styles.container, {backgroundColor: '#fffbe6'}]}>
      <Text style={styles.title}>About Screen</Text>
      <Text style={styles.subtitle}>
        This shows how we navigate between screens
      </Text>
    </View>
  );
}

const Stack = createNativeStackNavigator();

// --------------------
// App Entry
// --------------------
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {backgroundColor: '#007AFF'},
          headerTintColor: '#fff',
          headerTitleStyle: {fontWeight: '600'},
        }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
        <Stack.Screen name="Counter" component={CounterScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --------------------
// Styles
// --------------------
const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: '#fff'},
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    marginBottom: 24,
    textAlign: 'center',
  },
  counter: {fontSize: 20, marginBottom: 20},
  row: {flexDirection: 'row', alignItems: 'center'},
  buttonContainer: {marginVertical: 8, width: '70%'},
});
