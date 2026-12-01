import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text } from 'react-native';
import { COLORS, FONTS, SIZES } from '../constants/uiDesign';
import { RootStackParamList } from '../navigation/appNavigator';

export default function SettingsMenu() {
  const [visible, setVisible] = useState(false);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const closeMenu = () => setVisible(false);

  const handleProfile = () => {
    closeMenu();
    navigation.navigate('Profile');
  };

  const handleLogout = () => {
    closeMenu();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  const handleTerms = () => {
    closeMenu();
    navigation.navigate('TermsOfService');
  };

  return (
    <>
      {/* Settings icon */}
      <Pressable onPress={() => setVisible(true)} hitSlop={10}>
        <Ionicons
          name="reorder-four-outline"
          size={40}
          color={COLORS.black}
        />
      </Pressable>

      {/* Settings modal */}
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={closeMenu}
      >
        <Pressable style={styles.overlay} onPress={closeMenu}>
          <Pressable
            style={styles.menu}
            onPress={(event) => event.stopPropagation()}
          >
            <Pressable
              style={styles.option}
              onPress={handleProfile}
            >
              <Ionicons name="person-outline" size={21} color={COLORS.black} />
              <Text style={styles.optionText}>Profile</Text>
            </Pressable>

            <Pressable style={styles.option} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={21} color={COLORS.black} />
              <Text style={styles.optionText}>Log out</Text>
            </Pressable>

            <Pressable style={styles.option} onPress={handleTerms}>
              <Ionicons
                name="document-text-outline"
                size={21}
                color={COLORS.black}
              />
              <Text style={styles.optionText}>Terms of Service</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  menu: {
    position: 'absolute',
    top: 65,
    right: 20,
    width: 210,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingVertical: 8,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 16,
    gap: 12,
  },
  optionText: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
    color: COLORS.black,
  },
});
