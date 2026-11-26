import { Image, ScrollView, Text, View } from 'react-native';
import TextInputButton from '../components/inputButton';
import NavigationButton from '../components/navigationButton';
import SocialLoginButton from '../components/socialButton';
import { STYLES } from '../constants/uiDesign';

export default function LoginScreen() {
  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={STYLES.container}>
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

        <View style={STYLES.formContainer}>
          <TextInputButton placeholder="Email Address" />
          <TextInputButton
            placeholder="Password"
            secureTextEntry={true}
          />

          <NavigationButton
            title="Continue"
            destination="Splash"
          />
        </View>

        <View style={STYLES.footerContainer}>
          <Text style={[STYLES.footerText, { marginBottom: 10 }]}>
            Forgot your password?
          </Text>
          <Text style={STYLES.subtitle}>
            New user? Create an Account
          </Text>
          <Text style={STYLES.label}>
            Enter your email to sign up for this app
          </Text>
        </View>

        <View style={[STYLES.formContainer]}>
          <TextInputButton placeholder="email@domain.com" />
          <NavigationButton
            title="Continue"
            destination="Splash"
          />
        </View>

        <View style={STYLES.divider} />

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
