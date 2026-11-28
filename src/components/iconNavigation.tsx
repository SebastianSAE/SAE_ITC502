import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, StyleSheet } from 'react-native';
import { COLORS } from '../constants/uiDesign';
import { RootStackParamList } from '../navigation/appNavigator';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  destination: keyof RootStackParamList;
  size?: number;
  color?: string;
};

export default function IconNavigation({
  icon,
  destination,
  size = 22,
  color = COLORS.blackgray,
}: Props) {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Pressable
      style={styles.button}
      onPress={() => navigation.navigate(destination)}
      hitSlop={10}
    >
      <Ionicons name={icon} size={size} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
