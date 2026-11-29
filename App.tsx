import { Inter_400Regular, Inter_500Medium, Inter_700Bold } from '@expo-google-fonts/inter';
import { NavigationContainer } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { SavedJobsProvider } from './src/config/savedJobsContext';
import { SearchProvider } from './src/config/searchContext';
import AppNavigator from './src/navigation/appNavigator';

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SavedJobsProvider>
      <SearchProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </SearchProvider>  
    </SavedJobsProvider>
  );
}