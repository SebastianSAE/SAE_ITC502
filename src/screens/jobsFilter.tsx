import { Ionicons } from '@expo/vector-icons';
import { ScrollView, Text, View } from 'react-native';
import Header from '../components/header';
import JobOptions from '../components/jobOptions';
import JobTypeFilter from '../components/jobType';
import NavigationButton from '../components/navigationButton';
import SalaryFilter from '../components/salaryFilter';
import { STYLES } from '../constants/uiDesign';

export default function JobsFilterScreen() {
  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      showsVerticalScrollIndicator={false}
    >
        <View style={STYLES.container}>
            <Header
                searchPlaceholder="Search for jobs in Australia"
                searchDestination="JobsFilter"
            />

            {/* Filter heading */}
            <View
            style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 5,
            }}
            >
            <Text style={STYLES.subtitle}>Filter</Text>
            <Ionicons name="options-outline" size={24} />
            </View>

            {/* Filter components */}
            <JobTypeFilter />

            <SalaryFilter />

            <JobOptions
            name="Job Category"
            options={[
                'Engineering',
                'IT',
                'Design',
                'Marketing',
                'Hospitality',
            ]}
            />

            <JobOptions
            name="Location"
            options={[
                'New South Wales',
                'Victoria',
                'Queensland',
                'Western Australia',
                'South Australia',
                'Tasmania',
                'Australian Capital Territory',
                'Northern Territory',
            ]}
            />

            {/* Navigation buttons */}
            <View style={{ gap: 10, marginTop: 15, marginBottom: 20 }}>
            <NavigationButton
                title="Go to Log In Screen"
                destination="Login"
            />

            <NavigationButton
                title="Go to Main Screen"
                destination="Main"
            />
            </View>
        </View> 
    </ScrollView>
  );
}
