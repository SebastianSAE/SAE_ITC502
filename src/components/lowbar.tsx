import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS, SIZES } from '../constants/uiDesign';
import { RootStackParamList } from '../navigation/appNavigator';

export default function LowBar() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={styles.container}>
      <View style={styles.line} />
      {/* Navigation items */}
      <View style={styles.navigation}>

        <Pressable
          style={styles.tab}
          onPress={() => navigation.navigate('JobsFilter')}
        >
          <Ionicons name="search-outline" size={30} color={COLORS.black} />
          <Text style={styles.label}>Search</Text>
        </Pressable>

        <Pressable
          style={styles.tab}
          onPress={() => navigation.navigate('Main')}
        >
          <Ionicons name="home-outline" size={30} color={COLORS.black} />
          <Text style={styles.label}>Main</Text>
        </Pressable>

        <Pressable
          style={styles.tab}
          onPress={() => navigation.navigate('Saved')}
        >
          <Ionicons name="bookmark-outline" size={30} color={COLORS.black} />
          <Text style={styles.label}>Saved</Text>
        </Pressable>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: 'transparent',
    paddingBottom: 30,
  },
  line: {
    height: 1,
    backgroundColor: COLORS.whitegray,
    width: '100%',
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 12,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  label: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.body,
    color: COLORS.black,
  },
});
