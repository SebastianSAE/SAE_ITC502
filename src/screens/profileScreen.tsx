import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Alert, Image, Modal, Pressable, ScrollView, Text, View } from 'react-native';
import Header from '../components/header';
import TextInputButton from '../components/inputButton';
import LowBar from '../components/lowbar';
import { auth, db } from '../config/firebase';
import { COLORS, FONTS, SIZES, STYLES } from '../constants/uiDesign';

const states = [
  'New South Wales',
  'Victoria',
  'Queensland',
  'Western Australia',
  'South Australia',
  'Tasmania',
  'Australian Capital Territory',
  'Northern Territory',
];

const workRights = [
  'Australian Citizen',
  'Permanent Resident',
  'Student Visa',
  'Temporary Graduate Visa',
  'Working Holiday Visa',
  'Other',
];

type SelectionField = 'state' | 'workRights' | null;

export default function ProfileScreen() {
  const [studentEmail, setStudentEmail] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [state, setState] = useState('');
  const [workRight, setWorkRight] = useState('');

  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [resumeImage, setResumeImage] = useState<string | null>(null);

  const [selectionField, setSelectionField] =
    useState<SelectionField>(null);

  const [saving, setSaving] = useState(false);

  // Load the user's saved profile from Firestore
  useEffect(() => {
    const loadProfile = async () => {
      const user = auth.currentUser;

      if (!user) return;

      try {
        const profileRef = doc(db, 'users', user.uid);
        const profileSnapshot = await getDoc(profileRef);

        if (profileSnapshot.exists()) {
          const data = profileSnapshot.data();

          setStudentEmail(data.studentEmail || '');
          setContactEmail(data.contactEmail || '');
          setPhone(data.phone || '');
          setAddress(data.address || '');
          setState(data.state || '');
          setWorkRight(data.workRight || '');
        }
      } catch (error: any) {
        console.log('Firebase error code:', error.code);
        console.log('Firebase error message:', error.message);

        Alert.alert(
          'Load Error',
          `${error.code}\n${error.message}`,
        );
      }
    };

    loadProfile();
  }, []);

  // Save profile information to Firestore
  const handleSaveProfile = async () => {
    const user = auth.currentUser;

    if (!user) {
      Alert.alert('Login required', 'Please log in to save your profile.');
      return;
    }

    try {
      setSaving(true);

      const profileRef = doc(db, 'users', user.uid);

      await setDoc(
        profileRef,
        {
          studentEmail: studentEmail.trim(),
          contactEmail: contactEmail.trim(),
          phone: phone.trim(),
          address: address.trim(),
          state,
          workRight,
          updatedAt: new Date().toISOString(),
        },
        { merge: true },
      );

      Alert.alert('Success', 'Your profile has been saved.');
    } catch (error) {
      console.log('Error saving profile:', error);
      Alert.alert('Error', 'Could not save your profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Select profile picture from the gallery
  const openImagePicker = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permission required',
        'Please allow access to your photos to select a profile picture.',
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  // Take a photo of the resume using the camera
  const takeResumePhoto = async () => {
    const permission =
      await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permission required',
        'Please allow camera access to take a photo of your resume.',
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setResumeImage(result.assets[0].uri);
    }
  };

  const selectionOptions =
    selectionField === 'state' ? states : workRights;

  const selectionTitle =
    selectionField === 'state' ? 'Select State' : 'Select Work Rights';

  // Select an option
  const selectOption = (option: string) => {
    if (selectionField === 'state') {
      setState(option);
    } else if (selectionField === 'workRights') {
      setWorkRight(option);
    }
  };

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

          <View style={styles.card}>
            <Text style={STYLES.title}>Student Profile</Text>

            {/* Profile Picture */}
            <Pressable
              style={styles.pictureContainer}
              onPress={openImagePicker}
            >
              {profileImage ? (
                <Image
                  source={{ uri: profileImage }}
                  style={styles.profileImage}
                />
              ) : (
                <View style={styles.placeholderImage}>
                  <Ionicons
                    name="person-outline"
                    size={45}
                    color={COLORS.blackgray}
                  />
                </View>
              )}

              <View style={styles.cameraIcon}>
                <Ionicons name="camera" size={18} color={COLORS.white} />
              </View>
            </Pressable>

            <Text style={styles.pictureHint}>
              Change profile picture
            </Text>

            {/* Profile Information */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Student Email</Text>
              <TextInputButton
                placeholder="Enter your student email"
                value={studentEmail}
                onChangeText={setStudentEmail}
              />

              <Text style={styles.label}>Contact Email</Text>
              <TextInputButton
                placeholder="Enter your contact email"
                value={contactEmail}
                onChangeText={setContactEmail}
              />

              <Text style={styles.label}>Phone</Text>
              <TextInputButton
                placeholder="Enter your phone number"
                value={phone}
                onChangeText={setPhone}
              />

              <Text style={styles.label}>Address</Text>
              <TextInputButton
                placeholder="Enter your address"
                value={address}
                onChangeText={setAddress}
              />

              {/* State Selection */}
              <Text style={styles.label}>State</Text>
              <Pressable
                style={styles.selectButton}
                onPress={() => setSelectionField('state')}
              >
                <Text
                  style={[
                    styles.selectText,
                    !state && styles.placeholderText,
                  ]}
                >
                  {state || 'Select your state'}
                </Text>

                <Ionicons
                  name="chevron-down"
                  size={20}
                  color={COLORS.blackgray}
                />
              </Pressable>

              {/* Work Rights Selection */}
              <Text style={styles.label}>Work Rights</Text>
              <Pressable
                style={styles.selectButton}
                onPress={() => setSelectionField('workRights')}
              >
                <Text
                  style={[
                    styles.selectText,
                    !workRight && styles.placeholderText,
                  ]}
                >
                  {workRight || 'Select your work rights'}
                </Text>

                <Ionicons
                  name="chevron-down"
                  size={20}
                  color={COLORS.blackgray}
                />
              </Pressable>
            </View>

            {/* Profile Buttons */}
            <View style={styles.buttonsContainer}>
              <Pressable
                style={styles.actionButton}
                onPress={handleSaveProfile}
                disabled={saving}
              >
                <Text style={styles.actionButtonText}>
                  {saving ? 'Saving...' : 'Save Profile'}
                </Text>
              </Pressable>

              <Pressable
                style={styles.actionButton}
                onPress={takeResumePhoto}
              >
                <Text style={styles.actionButtonText}>
                  + Add resume
                </Text>
              </Pressable>
            </View>

            {/* Resume Photo Preview */}
            {resumeImage && (
              <View style={styles.resumePreview}>
                <Text style={styles.label}>Resume photo</Text>

                <Image
                  source={{ uri: resumeImage }}
                  style={styles.resumeImage}
                  resizeMode="contain"
                />

                <Pressable
                  onPress={() => setResumeImage(null)}
                >
                  <Text style={styles.removeResumeText}>
                    Remove photo
                  </Text>
                </Pressable>
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      <LowBar />

      {/* Selection Menu */}
      <Modal
        visible={selectionField !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectionField(null)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{selectionTitle}</Text>

            <ScrollView>
              {selectionOptions.map((option) => {
                const selected =
                  (selectionField === 'state' && state === option) ||
                  (selectionField === 'workRights' &&
                    workRight === option);

                return (
                  <Pressable
                    key={option}
                    style={styles.option}
                    onPress={() => selectOption(option)}
                  >
                    <Text style={styles.optionText}>{option}</Text>

                    <Ionicons
                      name={
                        selected
                          ? 'radio-button-on'
                          : 'radio-button-off'
                      }
                      size={20}
                      color={
                        selected ? COLORS.background : COLORS.blackgray
                      }
                    />
                  </Pressable>
                );
              })}
            </ScrollView>

            <Pressable
              style={styles.closeButton}
              onPress={() => setSelectionField(null)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = {
  card: {
    backgroundColor: 'transparent',
    borderRadius: 15,
    padding: 20,
    marginTop: 15,
    marginBottom: 20,
  },
  pictureContainer: {
    alignSelf: 'center' as const,
    marginTop: 20,
    position: 'relative' as const,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  placeholderImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E5E7EB',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  cameraIcon: {
    position: 'absolute' as const,
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.blackgray,
    borderRadius: 20,
    padding: 8,
  },
  pictureHint: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.body,
    color: COLORS.blackgray,
    textAlign: 'center' as const,
    marginTop: 8,
    marginBottom: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
    color: COLORS.black,
    marginTop: 8,
  },
  selectButton: {
    minHeight: 48,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingHorizontal: 12,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
  },
  selectText: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.body,
    color: COLORS.black,
  },
  placeholderText: {
    color: COLORS.blackgray,
  },
  buttonsContainer: {
    flexDirection: 'row' as const,
    gap: 12,
    marginTop: 25,
    alignItems: 'center' as const,
  },
  actionButton: {
    flex: 1,
    backgroundColor: COLORS.black,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center' as const,
  },
  actionButtonText: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
    color: COLORS.white,
  },
  resumePreview: {
    alignItems: 'center' as const,
    marginTop: 20,
  },
  resumeImage: {
    width: 180,
    height: 240,
    marginTop: 10,
    borderRadius: 10,
  },
  removeResumeText: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
    color: COLORS.blackgray,
    marginTop: 10,
    textDecorationLine: 'underline' as const,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    padding: 25,
  },
  modalContent: {
    width: '100%' as const,
    maxHeight: '75%' as const,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 20,
  },
  modalTitle: {
    fontFamily: FONTS.bold,
    fontSize: SIZES.body,
    color: COLORS.black,
    marginBottom: 15,
  },
  option: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.white,
  },
  optionText: {
    fontFamily: FONTS.regular,
    fontSize: SIZES.body,
    color: COLORS.black,
  },
  closeButton: {
    backgroundColor: COLORS.black,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center' as const,
    marginTop: 15,
  },
  closeButtonText: {
    fontFamily: FONTS.medium,
    fontSize: SIZES.body,
    color: COLORS.white,
  },
};

