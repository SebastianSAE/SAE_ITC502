import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StyleSheet, TextInput, View } from 'react-native';
import { useSearch } from '../config/searchContext';
import { COLORS, FONTS, SIZES } from '../constants/uiDesign';
import { RootStackParamList } from '../navigation/appNavigator';
import IconNavigation from './iconNavigation';

type Props = {
  placeholder: string;
  destination: keyof RootStackParamList;
};

export default function Searcher({ placeholder, destination }: Props) {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const { searchText, setSearchText } = useSearch();

  const handleSearch = () => {
    navigation.navigate(destination);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={COLORS.blackgray}
        returnKeyType="search"
        value={searchText}
        onChangeText={setSearchText}
        onSubmitEditing={handleSearch}
      />

      <IconNavigation
        icon="search"
        destination={destination}
        size={22}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 30,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontFamily: FONTS.regular,
    fontSize: SIZES.body,
    color: COLORS.black,
    paddingVertical: 12,
  },
});
