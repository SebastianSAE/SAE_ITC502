import LowBar from '@/components/lowbar';
import { ScrollView, Text, View } from 'react-native';
import { COLORS, FONTS, SIZES, STYLES } from '../constants/uiDesign';

export default function TermsOfServiceScreen() {
  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={STYLES.container}>
          <View style={styles.card}>
            <Text style={STYLES.title}>Terms of Service</Text>

            <Text style={styles.heading}>1. Introduction</Text>
            <Text style={styles.paragraph}>
              Welcome to StudentsJobs. By using this application, you agree to
              these Terms of Service. This application is designed to help students
              discover employment opportunities in Australia.
            </Text>

            <Text style={styles.heading}>2. User Accounts</Text>
            <Text style={styles.paragraph}>
              Users are responsible for keeping their account information accurate
              and maintaining the confidentiality of their login details.
            </Text>

            <Text style={styles.heading}>3. Job Listings</Text>
            <Text style={styles.paragraph}>
              Job information is provided for general informational purposes.
              Users should independently verify job details, employer information,
              and eligibility requirements before applying.
            </Text>

            <Text style={styles.heading}>4. User Responsibilities</Text>
            <Text style={styles.paragraph}>
              Users agree to provide accurate information and use the application
              respectfully and lawfully.
            </Text>

            <Text style={styles.heading}>5. Privacy</Text>
            <Text style={styles.paragraph}>
              Personal information should only be collected and used in accordance
              with the application's applicable privacy practices.
            </Text>

            <Text style={styles.heading}>6. Changes to These Terms</Text>
            <Text style={styles.paragraph}>
              These terms may be updated when the application or its features
              change. Users should review this section periodically.
            </Text>

            <Text style={styles.note}>
              Sample terms for demonstration purposes only.
            </Text>
          </View>
        </View>
      </ScrollView>

      <LowBar />
    </View>
  );
}

const styles = {
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  heading: {
    fontFamily: FONTS.bold,
    fontSize: SIZES.body,
    color: COLORS.black,
    marginTop: 25,
  },
  paragraph: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.body,
    color: COLORS.blackgray,
    lineHeight: 21,
    marginTop: 5,
  },
  note: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
    color: COLORS.blackgray,
    marginTop: 25,
    marginBottom: 10,
  },
};
