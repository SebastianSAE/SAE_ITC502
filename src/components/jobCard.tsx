import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, Linking, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSavedJobs } from '../config/savedJobsContext';
import { COLORS, FONTS, SIZES, STYLES } from '../constants/uiDesign';

type Props = {
  id: string;
  title: string;
  company: string;
  jobtype: string;
  location: string;
  salary: string;
  description: string;
  icon: any;
};

export default function JobCard({
  id,
  title,
  company,
  jobtype,
  location,
  salary,
  description,
  icon,
}: Props) {
  const [visible, setVisible] = useState(false);

  const { toggleSavedJob, isJobSaved } = useSavedJobs();

  const saved = isJobSaved(id);

  const handleSave = () => {
    toggleSavedJob({
      id,
      title,
      company,
      jobtype,
      location,
      salary,
      description,
      icon,
    });
  };

  return (
    <>
      <Pressable
        style={styles.card}
        onPress={() => setVisible(true)}
      >
        <View style={STYLES.imageHeader}>
          <Image source={icon} style={styles.companyIcon} />

          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.text}>{company}</Text>
          </View>
        </View>

        <View style={STYLES.divider} />

        <Text style={styles.salary}>
          {jobtype} · {salary}
        </Text>

        {/* Location */}
        <View style={styles.locationContainer}>
          <Ionicons
            name="navigate-circle-outline"
            size={20}
            color={COLORS.blackgray}
          />
          <Text style={styles.text}>{location}</Text>
        </View>

        {/* Card footer */}
        <View style={styles.cardFooter}>
          <Text style={styles.hint}>Tap to see details</Text>

          <Pressable
            onPress={(event) => {
              event.stopPropagation();
              handleSave();
            }}
            hitSlop={10}
          >
            <Ionicons
              name={saved ? 'bookmark' : 'bookmark-outline'}
              size={28}
              color={saved ? COLORS.black : COLORS.blackgray}
            />
          </Pressable>
        </View>
      </Pressable>

      {/* Job details modal */}
      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.modalContent}
            >
              <Text style={styles.title}>{title}</Text>

              <Text style={styles.text}>
                {company} · {location}
              </Text>

              <Text style={styles.salary}>{salary}</Text>

              <Text style={styles.description}>
                {description}
              </Text>
            </ScrollView>

            <View style={styles.modalButtons}>
              <Pressable
                style={styles.closeButton}
                onPress={() => setVisible(false)}
              >
                <Text style={styles.closeText}>Close</Text>
              </Pressable>

              <Pressable
                style={styles.applyButton}
                onPress={() => Linking.openURL('https://www.google.com')}
              >
                <Text style={styles.applyText}>Apply in company page</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: SIZES.body,
    color: COLORS.black,
  },
  text: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.body,
    color: COLORS.blackgray,
    marginTop: 4,
  },
  salary: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
    color: COLORS.black,
    marginTop: 4,
  },
  hint: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.small,
    color: COLORS.blackgray,
    marginTop: 6,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 15,
    maxHeight: '85%',
  },
  modalContent: {
    paddingBottom: 10,
  },
  description: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.body,
    color: COLORS.black,
    marginTop: 15,
    lineHeight: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },

  closeButton: {
    flex: 1,
    backgroundColor: COLORS.black,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  applyButton: {
    flex: 2,
    backgroundColor: COLORS.background,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  applyText: {
    color: COLORS.white,
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
  },
  closeText: {
    color: COLORS.white,
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
  },
  companyIcon: {
    width: 45,
    height: 45,
    resizeMode: 'contain',
    borderRadius: 8,
  },
});
