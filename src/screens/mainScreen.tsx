import { ScrollView, Text, View } from 'react-native';
import Header from '../components/header';
import JobCard from '../components/jobCard';
import NavigationButton from '../components/navigationButton';
import { STYLES } from '../constants/uiDesign';

export default function MainScreen() {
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

            {/* Recommended jobs */}
            <View style={STYLES.formContainer}>
            <Text style={[STYLES.subtitle, { marginBottom: 10 }]}>
                Recommended
            </Text>
            </View>

            {/* Job cards */}
            <JobCard
            title="UX Designer Junior"
            company="Information & Technology Company"
            jobtype="Casual, on site"
            location="Perth, Western Australia"
            salary="$39 an hour"
            description={`We are looking for a Junior UX Designer who is passionate about understanding user needs, creating wireframes and prototypes, and improving digital experiences.

            What we offer:

            · Flexible working arrangements suitable for students.
            · Mentorship and opportunities to learn from experienced designers.
            · Hands-on experience with real-world projects.
            · A collaborative and supportive team environment.`}
            icon={require('../../assets/images/icon.png')}
            />

            <JobCard
            title="Full-Stack Developer"
            company="Information & Technology Company"
            jobtype="Part time, remote"
            location="Osborne Park, Western Australia"
            salary="$41 an hour"
            description={`We are looking for a Junior Full Stack Developer to help build and maintain web applications. You will work with frontend and backend technologies, collaborate with the development team, and contribute to real-world projects. Basic knowledge of JavaScript, React, and databases is preferred.

            If this sounds like you, we encourage you to apply directly through the company email or website.`}
            icon={require('../../assets/images/favicon.png')}
            />

            {/* Navigation */}
            <View style={{ marginTop: 15, marginBottom: 20 }}>
            <NavigationButton
                title="Go to Searcher Jobs filter"
                destination="JobsFilter"
            />
            </View>
        </View>
    </ScrollView>
  );
}
