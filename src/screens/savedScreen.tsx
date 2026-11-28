import { ScrollView, Text, View } from 'react-native';
import JobCard from '../components/jobCard';
import LowBar from '../components/lowbar';
import { useSavedJobs } from '../config/savedJobsContext';
import { COLORS, FONTS, SIZES, STYLES } from '../constants/uiDesign';

export default function SavedScreen() {
  const { savedJobs } = useSavedJobs();

  return (
    <View style={{ flex: 1 }}>

      {/* Scrollable content */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={STYLES.container}>

          {/* Screen title */}
          <Text style={STYLES.title}>Saved Jobs</Text>

          {/* Saved jobs */}
          {savedJobs.length > 0 ? (
            savedJobs.map((job) => (
              <JobCard
                key={job.id}
                id={job.id}
                title={job.title}
                company={job.company}
                jobtype={job.jobtype}
                location={job.location}
                salary={job.salary}
                description={job.description}
                icon={job.icon}
              />
            ))
          ) : (
            <View style={{ alignItems: 'center', marginTop: 40 }}>
              <Text
                style={{
                  fontFamily: FONTS.medium,
                  fontSize: SIZES.body,
                  color: COLORS.blackgray,
                  textAlign: 'center',
                }}
              >
                You haven't saved any jobs yet.
              </Text>

              <Text
                style={{
                  fontFamily: FONTS.regular,
                  fontSize: SIZES.body,
                  color: COLORS.blackgray,
                  textAlign: 'center',
                  marginTop: 8,
                }}
              >
                Browse jobs and tap the bookmark icon to save them here.
              </Text>
            </View>
          )}

        </View>
      </ScrollView>

      {/* Fixed bottom navigation */}
      <LowBar />

    </View>
  );
}
