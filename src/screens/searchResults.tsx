import { Pressable, ScrollView, Text, View } from 'react-native';
import Header from '../components/header';
import IconNavigation from '../components/iconNavigation';
import JobCard from '../components/jobCard';
import LowBar from '../components/lowbar';
import { jobs } from '../config/jobsData';
import { useSearch } from '../config/searchContext';
import { COLORS, FONTS, SIZES, STYLES } from '../constants/uiDesign';

export default function SearchResultsScreen() {
  const {
    searchText,
    selectedType,
    setSelectedType,
    salary,
    setSalary,
    selectedCategory,
    setSelectedCategory,
    selectedLocation,
    setSelectedLocation,
  } = useSearch();

  const filteredJobs = jobs.filter((job) => {
    const search = searchText.trim().toLowerCase();

    const matchesSearch =
      search === '' ||
      job.title.toLowerCase().includes(search) ||
      job.company.toLowerCase().includes(search) ||
      job.location.toLowerCase().includes(search) ||
      job.state.toLowerCase().includes(search) ||
      job.category.some((category) =>
        category.toLowerCase().includes(search)
      );

    const matchesType =
        selectedType === null ||
        job.jobtype.includes(selectedType);

    const matchesSalary = job.hourlyRate >= salary;

    const matchesCategory =
        selectedCategory === null ||
        job.category.includes(selectedCategory);

    const matchesLocation =
      selectedLocation === null || job.state === selectedLocation;

    return (
      matchesSearch &&
      matchesType &&
      matchesSalary &&
      matchesCategory &&
      matchesLocation
    );
  });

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

        {/* Search Results, Active Filters and Filter Navigation */}
        <View
        style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginVertical: 10,
            gap: 8,
        }}
        >
        {/* Results count */}
        <Text style={STYLES.subtitle}>
            Results ({filteredJobs.length})
        </Text>

        {/* Active filter chips */}
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ flex: 1 }}
            contentContainerStyle={{
            gap: 6,
            alignItems: 'center',
            paddingHorizontal: 4,
            }}
        >
            {selectedType !== null && (
            <Pressable
                style={styles.filterChip}
                onPress={() => setSelectedType(null)}
            >
                <Text style={styles.chipText}>{selectedType}</Text>
                <Text style={styles.removeIcon}>×</Text>
            </Pressable>
            )}

            {selectedCategory !== null && (
            <Pressable
                style={styles.filterChip}
                onPress={() => setSelectedCategory(null)}
            >
                <Text style={styles.chipText}>{selectedCategory}</Text>
                <Text style={styles.removeIcon}>×</Text>
            </Pressable>
            )}

            {selectedLocation !== null && (
            <Pressable
                style={styles.filterChip}
                onPress={() => setSelectedLocation(null)}
            >
                <Text style={styles.chipText}>{selectedLocation}</Text>
                <Text style={styles.removeIcon}>×</Text>
            </Pressable>
            )}

            {salary > 0 && (
            <Pressable
                style={styles.filterChip}
                onPress={() => setSalary(0)}
            >
                <Text style={styles.chipText}>${salary}+</Text>
                <Text style={styles.removeIcon}>×</Text>
            </Pressable>
            )}
        </ScrollView>

        {/* Filter navigation */}
        <IconNavigation
            icon="options-outline"
            destination="JobsFilter"
            size={24}
        />
        </View>

          {/* Job cards */}
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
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
            ))
          ) : (
            <View style={{ alignItems: 'center', marginTop: 40 }}>
              <Text
                style={{
                  fontSize: 18,
                  color: COLORS.blackgray,
                  textAlign: 'center',
                }}
              >
                No jobs found
              </Text>

              <Text
                style={{
                  fontSize: 14,
                  color: COLORS.blackgray,
                  textAlign: 'center',
                  marginTop: 8,
                }}
              >
                Try changing your search or filter options.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      <LowBar />
    </View>
  );
}

const styles = {
  filterChip: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: COLORS.white,
    borderRadius: 50,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: COLORS.blackgray,
    gap: 5,
  },
  chipText: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
    color: COLORS.blackgray,
  },
  removeIcon: {
    fontSize: 16,
    color: COLORS.blackgray,
    fontWeight: 'bold' as const,
  },
};
