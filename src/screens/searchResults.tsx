import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Header from '../components/header';
import IconNavigation from '../components/iconNavigation';
import JobCard from '../components/jobCard';
import LowBar from '../components/lowbar';
import { jobs } from '../config/jobsData';
import { useSearch } from '../config/searchContext';
import { COLORS, FONTS, SIZES, STYLES } from '../constants/uiDesign';

const JOBS_PER_PAGE = 10;

export default function SearchResultsScreen() {
  const [currentPage, setCurrentPage] = useState(1);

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

  // Pagination calculations
  const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE);

  const startIndex = (currentPage - 1) * JOBS_PER_PAGE;
  const displayedJobs = filteredJobs.slice(
    startIndex,
    startIndex + JOBS_PER_PAGE
  );

  // Reset page when search or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchText,
    selectedType,
    salary,
    selectedCategory,
    selectedLocation,
  ]);

  // Show only three page numbers at a time
  const startPage = Math.floor((currentPage - 1) / 3) * 3 + 1;

  const visiblePages = Array.from(
    { length: Math.min(3, totalPages - startPage + 1) },
    (_, index) => startPage + index
  );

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
            <Text style={STYLES.subtitle}>
              Results ({filteredJobs.length})
            </Text>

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

            <IconNavigation
              icon="options-outline"
              destination="JobsFilter"
              size={24}
            />
          </View>

          {/* Job cards */}
          {displayedJobs.length > 0 ? (
            displayedJobs.map((job) => (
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

          {/* Pagination */}
          {totalPages > 1 && (
            <View style={styles.pagination}>
              {/* Previous */}
              <Pressable
                style={[
                  styles.pageButton,
                  currentPage === 1 && styles.disabledButton,
                ]}
                disabled={currentPage === 1}
                onPress={() => setCurrentPage(currentPage - 1)}
              >
                <Text style={styles.pageArrow}>‹</Text>
              </Pressable>

              {/* Page numbers */}
              {visiblePages.map((page) => (
                <Pressable
                  key={page}
                  style={[
                    styles.pageButton,
                    currentPage === page && styles.activePage,
                  ]}
                  onPress={() => setCurrentPage(page)}
                >
                  <Text
                    style={[
                      styles.pageText,
                      currentPage === page && styles.activePageText,
                    ]}
                  >
                    {page}
                  </Text>
                </Pressable>
              ))}

              {/* Next */}
              <Pressable
                style={[
                  styles.pageButton,
                  currentPage === totalPages && styles.disabledButton,
                ]}
                disabled={currentPage === totalPages}
                onPress={() => setCurrentPage(currentPage + 1)}
              >
                <Text style={styles.pageArrow}>›</Text>
              </Pressable>
            </View>
          )}

          {filteredJobs.length > 0 && (
            <Text style={styles.pageInfo}>
              Showing {startIndex + 1}–
              {Math.min(startIndex + JOBS_PER_PAGE, filteredJobs.length)}
              {' '}of {filteredJobs.length} jobs
            </Text>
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
  pagination: {
    flexDirection: 'row' as const,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    gap: 10,
    marginTop: 20,
    marginBottom: 10,
  },
  pageButton: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.whitegray,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  activePage: {
    backgroundColor: COLORS.black,
    borderColor: COLORS.black,
  },
  pageText: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
    color: COLORS.black,
  },
  activePageText: {
    color: COLORS.white,
  },
  pageArrow: {
    fontSize: 24,
    color: COLORS.black,
    lineHeight: 28,
  },
  disabledButton: {
    opacity: 0.35,
  },
  pageInfo: {
    textAlign: 'center' as const,
    fontFamily: FONTS.regular,
    fontSize: SIZES.body,
    color: COLORS.blackgray,
    marginBottom: 15,
  },
};

