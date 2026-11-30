import { Image, Text, View } from 'react-native';
import { STYLES } from '../constants/uiDesign';
import { RootStackParamList } from '../navigation/appNavigator';
import Searcher from './searcher';
import SettingsMenu from './settingsMenu';

type Props = {
  searchPlaceholder: string;
  searchDestination: keyof RootStackParamList;
};

export default function AppHeader({
  searchPlaceholder,
  searchDestination,
}: Props) {
  return (
    <>
      {/* Header */}
      <View style={STYLES.imageHeader}>
        <Image
          source={require('../../assets/images/logo.png')}
          style={{
            width: 50,
            height: 50,
            resizeMode: 'contain',
          }}
        />

        <View style={{ flex: 1 }}>
          <Text style={STYLES.title}>StudentsJobs</Text>
        </View>

        <SettingsMenu />
      </View>

      {/* Search bar */}
      <Searcher
        placeholder={searchPlaceholder}
        destination={searchDestination}
      />
    </>
  );
}