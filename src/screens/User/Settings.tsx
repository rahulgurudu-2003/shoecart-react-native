import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Switch, Animated, StatusBar, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, IconButton } from 'react-native-paper';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { useAppSelector } from '../../hooks/useAppSelector';
import { setDarkMode, setNotificationsEnabled } from '../../redux/slices/AuthSlice';
import { useTheme } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { presets } from '../../theme/typography';
import { Feather } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserStackParamList } from '../../navigators/Types';

type Props = NativeStackScreenProps<UserStackParamList, 'Settings'>;

export const Settings: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { isDarkMode, colors } = useTheme();
  const insets = useSafeAreaInsets();
  const notificationsEnabled = useAppSelector(state => state.auth.notificationsEnabled);


  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const triggerToast = (message: string) => {

    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    setToastMessage(message);
    setShowToast(true);


    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();


    toastTimeoutRef.current = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setShowToast(false);
      });
    }, 2500);
  };

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const handleThemeChange = (value: boolean) => {
    dispatch(setDarkMode(value));
  };

  const handleNotificationsChange = (value: boolean) => {
    dispatch(setNotificationsEnabled(value));
    triggerToast(value ? 'Notifications turned on!' : 'Notifications turned off!');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor={colors.surface} />


      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.borderLight, paddingTop: insets.top + 12, paddingBottom: 12 }]}>
        <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.goBack()} style={styles.headerIconBtn}>
          <Feather name="arrow-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Settings</Text>
        <View style={styles.headerIconBtn} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>

        <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>APPEARANCE</Text>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconWrapper, { backgroundColor: isDarkMode ? '#312E81' : '#EEF2FF' }]}>
                <Feather name={isDarkMode ? 'moon' : 'sun'} size={20} color={colors.primary} />
              </View>
              <View style={styles.rowTextContainer}>
                <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>Dark Mode</Text>
                <Text style={[styles.rowSubtitle, { color: colors.textSecondary }]}>Toggle light or dark theme</Text>
              </View>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={handleThemeChange}
              trackColor={{ false: '#D1D5DB', true: colors.primary }}
              thumbColor={Platform.OS === 'android' ? (isDarkMode ? '#FFFFFF' : '#F3F4F6') : undefined}
            />
          </View>
        </View>


        <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>PREFERENCES</Text>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconWrapper, { backgroundColor: notificationsEnabled ? '#D1FAE5' : (isDarkMode ? '#334155' : '#F1F5F9') }]}>
                <Feather
                  name={notificationsEnabled ? 'bell' : 'bell-off'}
                  size={20}
                  color={notificationsEnabled ? colors.success : colors.textSecondary}
                />
              </View>
              <View style={styles.rowTextContainer}>
                <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>Push Notifications</Text>
                <Text style={[styles.rowSubtitle, { color: colors.textSecondary }]}>Receive alerts on cart and orders</Text>
              </View>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={handleNotificationsChange}
              trackColor={{ false: '#D1D5DB', true: colors.primary }}
              thumbColor={Platform.OS === 'android' ? (notificationsEnabled ? '#FFFFFF' : '#F3F4F6') : undefined}
            />
          </View>
        </View>
      </ScrollView>


      {showToast && (
        <Animated.View
          style={[
            styles.toastContainer,
            {
              backgroundColor: isDarkMode ? '#1E293B' : '#FFFFFF',
              borderColor: colors.border,
              opacity: fadeAnim,
            },
          ]}
        >
          <Feather
            name={notificationsEnabled ? 'bell' : 'bell-off'}
            size={18}
            color={notificationsEnabled ? colors.success : colors.error}
            style={styles.toastIcon}
          />
          <Text style={[styles.toastText, { color: colors.textPrimary }]}>{toastMessage}</Text>
          <IconButton
            icon="close"
            size={16}
            iconColor={colors.textSecondary}
            onPress={() => setShowToast(false)}
            style={styles.toastClose}
          />
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  headerIconBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    ...presets.h2,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: spacing.md,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
    paddingLeft: spacing.xs,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: spacing.md,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  rowTextContainer: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  rowSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  toastContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 40 : 30,
    left: spacing.lg,
    right: spacing.lg,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    borderWidth: 1,
    zIndex: 9999,
  },
  toastIcon: {
    marginRight: spacing.sm,
  },
  toastText: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  toastClose: {
    margin: 0,
  },
});

export default Settings;
