import { Ionicons } from '@expo/vector-icons';
import { ScrollView, Text, View } from 'react-native';
import Header from '../components/header';
import JobOptions from '../components/jobOptions';
import JobTypeFilter from '../components/jobType';
import LowBar from '../components/lowbar';
import SalaryFilter from '../components/salaryFilter';
import { STYLES } from '../constants/uiDesign';

export default function JobsFilterScreen() {
  return (
    <View style={{ flex: 1 }}>
        <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        >
            <View style={STYLES.container}>
                <Header
                    searchPlaceholder="Search for jobs in Australia"
                    searchDestination="JobsResults"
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
                    'Design',
                    'Data & Analytics',
                    'Cybersecurity',
                    'Development',
                    'Business',
                    'Marketing',
                    'Finance & Accounting',
                    'Project Management',
                    'Researcher',
                    'Science'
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
            </View> 
        </ScrollView>
        <LowBar />
    </View>
  );
}
