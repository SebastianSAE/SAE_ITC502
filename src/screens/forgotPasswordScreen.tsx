import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { sendPasswordResetEmail } from 'firebase/auth';
import { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, Text, View } from 'react-native';

import TextInputButton from '../components/inputButton';
import { auth } from '../config/firebase';
import { COLORS, FONTS, SIZES, STYLES } from '../constants/uiDesign';
import { RootStackParamList } from '../navigation/appNavigator';

export default function ForgotPasswordScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async () => {
    if (!email.trim()) {
      Alert.alert('Missing information', 'Please enter your email address.');
      return;
    }

    try {
      setLoading(true);

      await sendPasswordResetEmail(auth, email.trim());

      Alert.alert(
        'Check your email',
        'If an account exists for this email, you will receive a password reset link.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );

      setEmail('');
    } catch (error: any) {
      let message = 'Unable to send the reset email. Please try again.';

      if (error.code === 'auth/invalid-email') {
        message = 'Please enter a valid email address.';
      } else if (error.code === 'auth/too-many-requests') {
        message = 'Too many attempts. Please try again later.';
      }

      Alert.alert('Reset failed', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View style={STYLES.container}>

        <View style={STYLES.headingContainer}>
          <Text style={STYLES.title}>Forgot Password?</Text>

          <Text style={STYLES.subtitle}>
            Enter your email address and we will send you a link to reset your password.
          </Text>
        </View>

        <View style={STYLES.formContainer}>
          <TextInputButton
            placeholder="Email Address"
            value={email}
            onChangeText={setEmail}
          />

          <Pressable
            onPress={handleResetPassword}
            disabled={loading}
            style={{
              backgroundColor: COLORS.black,
              padding: 12,
              borderRadius: 10,
              alignItems: 'center',
            }}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text
                style={{
                  color: COLORS.white,
                  fontFamily: FONTS.medium,
                  fontSize: SIZES.body,
                }}
              >
                Send Reset Email
              </Text>
            )}
          </Pressable>

          <Pressable
            onPress={() => navigation.goBack()}
            style={{ alignItems: 'center', marginTop: 10 }}
          >
            <Text style={STYLES.label}>Back to Login</Text>
          </Pressable>
        </View>

      </View>
    </ScrollView>
  );
}
