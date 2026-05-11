import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { TabNavigator } from './src/navigation/StackNavigation';

const App=()=> {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <TabNavigator/>
    </NavigationContainer>
  );
}

export default App;


