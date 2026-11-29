import Slider from '@react-native-community/slider';
import { StyleSheet, Text, View } from 'react-native';
import { useSearch } from '../config/searchContext';
import { COLORS, FONTS, SIZES } from '../constants/uiDesign';

export default function SalaryFilter() {
  const { salary, setSalary } = useSearch();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Salary Amount</Text>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={styles.subtitle}>Rate per hour</Text>
        <Text style={styles.amount}>${salary}</Text>
      </View>

      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={100}
        step={1}
        value={salary}
        onValueChange={setSalary}
      />

      <View style={styles.labels}>
        <Text>$0</Text>
        <Text>$100</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    padding: 14,
    borderRadius: 24,
    marginVertical: 10,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: SIZES.body,
    color: COLORS.black,
  },

  subtitle: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
    color: COLORS.black,
  },
  amount: {
    fontFamily: FONTS.bold,
    fontSize: SIZES.body,
    color: COLORS.black,
    marginTop: 10,
  },
  slider: {
    width: '100%',
    height: 35,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.body,
    color: COLORS.blackgray,
  },
});