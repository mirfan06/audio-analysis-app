/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, useColorScheme } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { AudioVisualizerScreen } from './src/screens/AudioVisualizerScreen';
import SimpleModuleTest from './src/screens/SimpleModuleTest';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {/* <AudioVisualizerScreen /> */}
      <SimpleModuleTest />
    </SafeAreaProvider>
  );
}

export default App;
