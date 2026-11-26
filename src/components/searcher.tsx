
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { COLORS, FONTS, SIZES } from '../constants/uiDesign';
import { RootStackParamList } from '../navigation/appNavigator';

type Props = {
  placeholder: string;
  destination: keyof RootStackParamList;
};

export default function Searcher({ placeholder, destination }: Props) {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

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
        onSubmitEditing={handleSearch}
      />

      <Pressable onPress={handleSearch} hitSlop={10}>
        <Ionicons
          name="search"
          size={22}
          color={COLORS.blackgray}
        />
      </Pressable>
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
