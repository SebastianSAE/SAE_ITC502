import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { ActivityIndicator, Alert, Image, Pressable, ScrollView, Text, View } from 'react-native';
import TextInputButton from '../components/inputButton';
import SocialLoginButton from '../components/socialButton';
import { auth } from '../config/firebase';
import { COLORS, FONTS, SIZES, STYLES } from '../constants/uiDesign';
import { RootStackParamList } from '../navigation/appNavigator';

export default function LoginScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  // Login information
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Registration information
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [loginLoading, setLoginLoading] = useState(false);
  const [signupLoading, setSignupLoading] = useState(false);

  // LOGIN
  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing information', 'Please enter your email and password.');
      return;
    }

    try {
      setLoginLoading(true);

      await signInWithEmailAndPassword(auth, email.trim(), password);
      clearInputs();
      navigation.navigate('Splash');

    } catch {
      Alert.alert('Login failed', 'Incorrect user try again');

    } finally {
      setLoginLoading(false);
    }
  };

  // SIGN UP
  const handleSignup = async () => {
    if (!signupEmail.trim() || !signupPassword || !confirmPassword) {
      Alert.alert('Missing information', 'Please complete all registration fields.');
      return;
    }

    if (signupPassword !== confirmPassword) {
      Alert.alert('Password error', 'Passwords do not match.');
      return;
    }

    if (signupPassword.length < 6) {
      Alert.alert('Password error', 'Password must contain at least 6 characters.');
      return;
    }

    try {
      setSignupLoading(true);

      await createUserWithEmailAndPassword(
        auth,
        signupEmail.trim(),
        signupPassword
      );

      Alert.alert('Account created', 'Welcome to Student Jobs!');
      clearInputs();
      navigation.navigate('Splash');

    } catch (error: any) {
      let message = 'Unable to create your account. Please try again.';

      if (error.code === 'auth/email-already-in-use') {
        message = 'This email is already registered.';
      } else if (error.code === 'auth/invalid-email') {
        message = 'Please enter a valid email address.';
      } else if (error.code === 'auth/weak-password') {
        message = 'Please choose a stronger password.';
      }

      Alert.alert('Registration failed', message);

    } finally {
      setSignupLoading(false);
    }
  };

  // Clean Page
  const clearInputs = () => {
      setEmail('');
      setPassword('');
      setSignupEmail('');
      setSignupPassword('');
      setConfirmPassword('');
    };

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={STYLES.container}>

        {/* Heading */}
        <View style={STYLES.headingContainer}>
          <Image
            source={require('../../assets/images/logo.png')}
            style={{
              width: 100,
              height: 100,
              resizeMode: 'contain',
            }}
          />

          <Text style={[STYLES.title, { marginBottom: 10 }]}>
            Student Jobs
          </Text>

          <Text style={STYLES.subtitle}>Welcome Back!</Text>
        </View>

        {/* LOGIN FORM */}
        <View style={STYLES.formContainer}>
          <TextInputButton
            placeholder="Email Address"
            value={email}
            onChangeText={setEmail}
          />

          <TextInputButton
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Pressable
            onPress={handleLogin}
            disabled={loginLoading}
            style={{
              backgroundColor: COLORS.black,
              padding: 12,
              borderRadius: 10,
              alignItems: 'center',
            }}
          >
            {loginLoading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={{
                color: COLORS.white,
                fontFamily: FONTS.medium,
                fontSize: SIZES.body,
              }}>
                Continue
              </Text>
            )}
          </Pressable>
        </View>

        {/* SIGN UP MESSAGE */}
        <View style={STYLES.footerContainer}>
          <Pressable
            onPress={() => navigation.navigate('Password')}
            style={{ marginBottom: 10 }}
          >
            <Text style={STYLES.footerText}>
              Forgot your password?
            </Text>
          </Pressable>

          <Text style={STYLES.subtitle}>
            New user? Create an Account
          </Text>

          <Text style={STYLES.label}>
            Enter your details to sign up for this app
          </Text>
        </View>

        {/* SIGN UP FORM */}
        <View style={STYLES.formContainer}>
          <TextInputButton
            placeholder="Email Address"
            value={signupEmail}
            onChangeText={setSignupEmail}
          />

          <TextInputButton
            placeholder="Password"
            secureTextEntry
            value={signupPassword}
            onChangeText={setSignupPassword}
          />

          <TextInputButton
            placeholder="Confirm Password"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          <Pressable
            onPress={handleSignup}
            disabled={signupLoading}
            style={{
              backgroundColor: COLORS.black,
              padding: 12,
              borderRadius: 10,
              alignItems: 'center',
            }}
          >
            {signupLoading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={{
                color: COLORS.white,
                fontFamily: FONTS.medium,
                fontSize: SIZES.body,
              }}>
                Create Account
              </Text>
            )}
          </Pressable>
        </View>

        <View style={STYLES.divider} />

        {/* SOCIAL LOGIN */}
        <View style={STYLES.formContainer}>
          <SocialLoginButton provider="Google" />
          <SocialLoginButton provider="Apple" />
        </View>

        <View style={STYLES.footerContainer}>
          <Text style={STYLES.footerText}>
            By clicking continue, you agree to our Terms of Service and Privacy Policy
          </Text>
        </View>

      </View>
    </ScrollView>
  );
}
