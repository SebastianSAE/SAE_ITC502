
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS, FONTS, SIZES } from '../constants/uiDesign';
import { RootStackParamList } from '../navigation/appNavigator';

type Props = {
  provider: 'Google' | 'Apple';
};

export default function SocialLoginButton({ provider }: Props) {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Pressable
      style={styles.button}
      onPress={() => navigation.navigate('Main')}
    >
      <View style={styles.icon}>
        {provider === 'Google' ? (
          <FontAwesome name="google" size={20} color="#4285F4" />
        ) : (
          <Ionicons name="logo-apple" size={23} color={COLORS.black} />
        )}
      </View>

      <Text style={styles.text}>
        Continue with {provider}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.white,
    padding: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 0,
    borderWidth: 1,
    borderColor: COLORS.whitegray,
  },
  icon: {
    position: 'absolute',
    left: 15,
  },
  text: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
    color: COLORS.black,
  },
});
