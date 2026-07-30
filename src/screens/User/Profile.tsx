import React from 'react';
import { View, StyleSheet, ScrollView, Alert, TouchableOpacity, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Text, IconButton } from 'react-native-paper';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { logout, deleteAccount, registerUser } from '../../redux/slices/AuthSlice';
import { colors, useTheme } from '../../theme/colors';
import { spacing, normalize } from '../../theme/spacing';
import { presets } from '../../theme/typography';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { UserTabParamList } from '../../navigators/Types';
import * as ImagePicker from 'expo-image-picker';
import { Feather } from '@expo/vector-icons';

type Props = BottomTabScreenProps<UserTabParamList, 'ProfileTab'>;

export const Profile: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const registeredUsers = useAppSelector(state => state.auth.registeredUsers);
  const userEmail = useAppSelector(state => state.auth.userEmail) || 'john.doe@example.com';
  const emailKey = userEmail.trim().toLowerCase();
  const currentUser = registeredUsers[emailKey];

  const userName = currentUser?.fullName || (userEmail
    ? userEmail.split('@')[0].split('.').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    : 'John Doe');

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to permanently delete your account and erase all registration details? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(deleteAccount({ email: userEmail }));
          },
        },
      ]
    );
  };

  const handlePickFromGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Please grant library permissions to select a profile photo.');
      return;
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const pickedUri = result.assets[0].uri;
        dispatch(
          registerUser({
            email: userEmail,
            password: currentUser?.password || '123456',
            role: currentUser?.role || 'USER',
            fullName: userName,
            avatarUri: pickedUri,
          })
        );
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to pick image.');
    }
  };

  const isLikelyFemale = (name: string): boolean => {
    const cleaned = name.trim().toLowerCase();
    if (!cleaned) return false;

    const words = cleaned.split(/\s+/);
    const firstName = words[0];
    const lastName = words[words.length - 1];

    if (lastName === 'singh' || lastName === 'kumar' || lastName === 'prasad') {
      return false;
    }
    if (lastName === 'kaur' || lastName === 'devi') {
      return true;
    }

    const maleNames = new Set([
      'aditya', 'krishna', 'rama', 'shiva', 'ravi', 'hari', 'rishi', 'ali',
      'sanjay', 'vijay', 'ajay', 'jay', 'vinay', 'uday', 'akshay', 'abhay',
      'arya', 'chandra', 'surya', 'rudra', 'mustafa', 'musa', 'yusuf',
      'isa', 'zakaria', 'yahya', 'taha', 'hamza', 'anas', 'osama', 'abraham'
    ]);
    if (maleNames.has(firstName)) {
      return false;
    }

    const femaleNames = new Set([
      'kiran', 'komal', 'sheetal', 'payal', 'prerna', 'simran', 'poonam',
      'shobha', 'rekha', 'hema', 'jaya', 'sushma', 'saraswati', 'laxmi', 'parvati'
    ]);
    if (femaleNames.has(firstName)) {
      return true;
    }

    if (
      firstName.endsWith('esh') ||
      firstName.endsWith('ash') ||
      firstName.endsWith('ish') ||
      firstName.endsWith('it') ||
      firstName.endsWith('an') ||
      firstName.endsWith('am') ||
      firstName.endsWith('al') ||
      firstName.endsWith('eep') ||
      firstName.endsWith('een') ||
      firstName.endsWith('eer') ||
      firstName.endsWith('eev') ||
      firstName.endsWith('dev') ||
      firstName.endsWith('raj') ||
      firstName.endsWith('meet') ||
      firstName.endsWith('preet')
    ) {
      return false;
    }

    if (
      firstName.endsWith('a') ||
      firstName.endsWith('i') ||
      firstName.endsWith('y') ||
      firstName.endsWith('ee') ||
      firstName.endsWith('e')
    ) {
      return true;
    }

    return false;
  };

  const isFemale = isLikelyFemale(userName);

  const getAvatarSource = () => {

    const isCustomAvatar = currentUser?.avatarUri &&
      !currentUser.avatarUri.startsWith('http://') &&
      !currentUser.avatarUri.startsWith('https://') &&
      currentUser.avatarUri !== 'male_preset';

    if (isCustomAvatar) {
      return { uri: currentUser.avatarUri };
    }
    if (isFemale) {
      return require('../../../assets/Useravatar.png');
    }
    return require('../../../assets/Adminavatar.png');
  };

  const menuItems = [
    {
      icon: 'clipboard-list-outline',
      title: 'My Orders',
      onPress: () => navigation.navigate('OrdersTab'),
    },
    {
      icon: 'cart-outline',
      title: 'My Cart',
      onPress: () => navigation.navigate('CartTab'),
    },
    {
      icon: 'map-marker-outline',
      title: 'Manage Address',
      onPress: () => Alert.alert('Address Details', 'Default Address:\n1-2-908, Kukatpally, Hyderabad, Telangana 50018'),
    },
    {
      icon: 'cog-outline',
      title: 'Settings',
      onPress: () => navigation.navigate('Settings' as any),
    },
    {
      icon: 'help-circle-outline',
      title: 'Help & Support',
      onPress: () => Alert.alert('Support', 'Contact Support:\nrahulgurudu2001@gmail.com\n6301406022'),
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor={colors.surface} />

      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.borderLight, paddingTop: insets.top + 12 }]}>
        <IconButton
          icon="arrow-left"
          size={24}
          iconColor={colors.primary}
          onPress={() => navigation.navigate('CatalogTab')}
          style={[styles.backBtn, { backgroundColor: colors.surface }]}
        />
        <View style={styles.headerTitleContainer}>
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>PROFILE</Text>
        </View>
        <View style={{ width: 48 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        <TouchableOpacity activeOpacity={0.9} onPress={handlePickFromGallery} style={styles.profileCard}>
          <View style={styles.profileCardBody}>
            <View style={styles.avatarWrapper}>
              <Image
                source={getAvatarSource()}
                style={[styles.avatarImage, { borderColor: colors.surface }]}
                transition={200}
              />
              <View style={[styles.cameraOverlay, { backgroundColor: colors.surface, borderColor: colors.primary }]}>
                <Feather name="camera" size={12} color={colors.primary} />
              </View>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{userName}</Text>
              <Text style={styles.profileEmail}>{userEmail}</Text>
            </View>
          </View>
        </TouchableOpacity>


        <View style={styles.optionsList}>
          {menuItems.map((item, idx) => (
            <TouchableOpacity
              key={idx}
              activeOpacity={0.85}
              onPress={item.onPress}
              style={[
                styles.optionItem,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <IconButton
                icon={item.icon}
                size={22}
                iconColor={colors.primary}
                style={styles.optionIcon}
              />
              <Text style={[styles.optionTitle, { color: colors.textPrimary }]}>{item.title}</Text>
              <IconButton
                icon="chevron-right"
                size={20}
                iconColor={colors.textSecondary}
                style={styles.optionChevron}
              />
            </TouchableOpacity>
          ))}


          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleLogout}
            style={[
              styles.optionItem,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <IconButton
              icon="logout"
              size={22}
              iconColor={colors.error}
              style={styles.optionIcon}
            />
            <Text style={[styles.optionTitle, styles.logoutText]}>Logout</Text>
            <IconButton
              icon="chevron-right"
              size={20}
              iconColor={colors.error}
              style={styles.optionChevron}
            />
          </TouchableOpacity>


          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleDeleteAccount}
            style={[
              styles.optionItem,
              {
                borderColor: isDarkMode ? '#5F1A1A' : '#FEE2E2',
                backgroundColor: isDarkMode ? '#2D1F1F' : '#FFFDFD',
              },
            ]}
          >
            <IconButton
              icon="trash-can-outline"
              size={22}
              iconColor={colors.error}
              style={styles.optionIcon}
            />
            <Text style={[styles.optionTitle, styles.logoutText]}>Delete Account</Text>
            <IconButton
              icon="chevron-right"
              size={20}
              iconColor={colors.error}
              style={styles.optionChevron}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  backBtn: {
    margin: 0,
    marginLeft: -8,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  profileCard: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: spacing.md,
    margin: spacing.lg,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  profileCardBody: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: spacing.xs,
  },
  avatarWrapper: {
    position: 'relative',
    width: normalize(72),
    height: normalize(72),
  },
  avatarImage: {
    width: normalize(72),
    height: normalize(72),
    borderRadius: normalize(36),
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  cameraOverlay: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#FFFFFF',
    borderRadius: normalize(12),
    width: normalize(24),
    height: normalize(24),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  profileInfo: {
    marginLeft: spacing.md,
    flex: 1,
  },
  profileName: {
    fontSize: normalize(20),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  profileEmail: {
    fontSize: normalize(13),
    color: '#E0E7FF',
    marginTop: 2,
  },
  optionsList: {
    paddingHorizontal: spacing.lg,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: normalize(12),
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  optionIcon: {
    margin: 0,
    marginRight: spacing.sm,
  },
  optionTitle: {
    fontSize: normalize(15),
    fontWeight: '600',
    color: '#1E293B',
    flex: 1,
  },
  optionChevron: {
    margin: 0,
  },
  logoutText: {
    color: colors.error,
  },
});

export default Profile;
