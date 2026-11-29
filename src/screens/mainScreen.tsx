import { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';
import Header from '../components/header';
import IconNavigation from '../components/iconNavigation';
import JobCard from '../components/jobCard';
import LowBar from '../components/lowbar';
import { jobs } from '../config/jobsData';
import { STYLES } from '../constants/uiDesign';

export default function MainScreen() {
  const randomJobs = useMemo(() => {
    return [...jobs]
        .sort(() => Math.random() - 0.5)
        .slice(0, 5);
    }, []);
  
    return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={STYLES.container}>
          <Header
            searchPlaceholder="Search for jobs in Australia"
            searchDestination="JobsResults"
          />

          {/* Filter and Recommended */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginVertical: 10,
            }}
          >
            <Text style={STYLES.subtitle}>Recommended</Text>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={STYLES.subtitle}>Filter</Text>

              <IconNavigation
                icon="options-outline"
                destination="JobsFilter"
                size={24}
              />
            </View>
          </View>

          {/* Job cards */}
          {randomJobs.map((job) => (
            <JobCard
              key={job.id}
              id={job.id}
              title={job.title}
              company={job.company}
              jobtype={job.jobtype.join(' / ')}
              location={`${job.location}, ${job.state}`}
              salary={job.salary}
              description={job.description}
              icon={job.icon}
            />
          ))}
        </View>
      </ScrollView>

      <LowBar />
    </View>
  );
}

