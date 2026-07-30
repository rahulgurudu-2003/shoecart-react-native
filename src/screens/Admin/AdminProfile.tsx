import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  Alert,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Text, Avatar, IconButton } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { useAppSelector } from '../../hooks/useAppSelector';
import { logout, registerUser, login, deleteAccount } from '../../redux/slices/AuthSlice';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

interface ProfileItem {
  id: string;
  name: string;
  email: string;
  role: 'User' | 'Admin';
  joinedDate: string;
  avatarBg: string;
}

interface RoleItem {
  id: string;
  name: string;
  description: string;
  usersCount: number;
}

const INITIAL_PROFILES: ProfileItem[] = [
  { id: '1', name: 'John Doe', email: 'john.doe@example.com', role: 'User', joinedDate: '20 Jul 2025', avatarBg: '#EDE9FE' },
  { id: '2', name: 'Jane Smith', email: 'jane.smith@example.com', role: 'User', joinedDate: '20 Jul 2025', avatarBg: '#F3E8FF' },
  { id: '3', name: 'Mike Johnson', email: 'mike.johnson@example.com', role: 'User', joinedDate: '19 Jul 2025', avatarBg: '#FAE8FF' },
  { id: '4', name: 'Sarah Wilson', email: 'sarah.wilson@example.com', role: 'User', joinedDate: '18 Jul 2025', avatarBg: '#FCE7F3' },
  { id: '5', name: 'David Brown', email: 'david.brown@example.com', role: 'Admin', joinedDate: '18 Jul 2025', avatarBg: '#E0F2FE' },
  { id: '6', name: 'Emily Davis', email: 'emily.davis@example.com', role: 'User', joinedDate: '17 Jul 2025', avatarBg: '#E0FFF4' },
  { id: '7', name: 'Chris Lee', email: 'chris.lee@example.com', role: 'Admin', joinedDate: '17 Jul 2025', avatarBg: '#FEF3C7' },
  { id: '8', name: 'Jessica Taylor', email: 'jessica.taylor@example.com', role: 'User', joinedDate: '16 Jul 2025', avatarBg: '#FFEDD5' },
];

const INITIAL_ROLES: RoleItem[] = [
  { id: 'r1', name: 'Super Admin', description: 'Full access to system, configs, database and actions', usersCount: 2 },
  { id: 'r2', name: 'Store Manager', description: 'Access to catalog, stock updates, analytics and orders', usersCount: 3 },
  { id: 'r3', name: 'Support Staff', description: 'View orders and catalog. Can process cancellations & support requests', usersCount: 5 },
  { id: 'r4', name: 'Customer', description: 'Regular shopper role. Can browse, buy, and manage personal profile', usersCount: 1420 },
];

type ViewState = 'profile' | 'manage_users';
type ActiveTab = 'Users' | 'Admins' | 'Roles & Permissions';

export const AdminProfile: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();


  const [viewState, setViewState] = useState<ViewState>('profile');
  const [activeTab, setActiveTab] = useState<ActiveTab>('Users');


  const [profiles, setProfiles] = useState<ProfileItem[]>(INITIAL_PROFILES);
  const [roles, setRoles] = useState<RoleItem[]>(INITIAL_ROLES);


  const registeredUsers = useAppSelector(state => state.auth.registeredUsers);
  const loggedInEmail = useAppSelector(state => state.auth.userEmail) || 'admin@shoecart.com';
  const emailKey = loggedInEmail.trim().toLowerCase();
  const currentUser = registeredUsers[emailKey];


  const getFallbackName = () => {
    if (currentUser?.fullName) return currentUser.fullName;
    const prefix = loggedInEmail.split('@')[0];
    return prefix.charAt(0).toUpperCase() + prefix.slice(1);
  };

  const [adminName, setAdminName] = useState(getFallbackName());
  const [adminEmail, setAdminEmail] = useState(currentUser?.email || loggedInEmail);
  const [isAdminEditVisible, setIsAdminEditVisible] = useState(false);

  React.useEffect(() => {
    setAdminName(getFallbackName());
    setAdminEmail(currentUser?.email || loggedInEmail);
  }, [currentUser, loggedInEmail]);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Please grant photo library permissions in your device settings to select a profile picture.');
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
            email: loggedInEmail,
            password: currentUser?.password || '123456',
            role: currentUser?.role || 'ADMIN',
            fullName: adminName,
            avatarUri: pickedUri,
          })
        );
      }
    } catch (err) {
      Alert.alert('Error', 'An error occurred while picking the image.');
    }
  };


  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);


  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);


  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [roleInput, setRoleInput] = useState<'User' | 'Admin'>('User');


  const [activePage, setActivePage] = useState(1);


  const filteredProfiles = profiles.filter(p => {
    const matchesTab = activeTab === 'Users' ? p.role === 'User' : p.role === 'Admin';
    if (!matchesTab) return false;
    if (searchQuery.trim() === '') return true;
    return p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.email.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  const handleEditClick = (profile: ProfileItem) => {
    setSelectedProfileId(profile.id);
    setNameInput(profile.name);
    setEmailInput(profile.email);
    setRoleInput(profile.role);
    setIsEditModalVisible(true);
  };

  const handleSaveEdit = () => {
    if (!nameInput.trim() || !emailInput.trim()) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    setProfiles(prev => prev.map(p => p.id === selectedProfileId ? { ...p, name: nameInput, email: emailInput, role: roleInput } : p));
    setIsEditModalVisible(false);
    setSelectedProfileId(null);
  };

  const handleDeleteClick = (profile: ProfileItem) => {
    Alert.alert(
      'Delete User',
      `Are you sure you want to delete ${profile.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setProfiles(prev => prev.filter(p => p.id !== profile.id));
          }
        }
      ]
    );
  };

  const handleAddClick = () => {
    setNameInput('');
    setEmailInput('');
    setRoleInput(activeTab === 'Admins' ? 'Admin' : 'User');
    setIsAddModalVisible(true);
  };

  const handleSaveAdd = () => {
    if (!nameInput.trim() || !emailInput.trim()) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    const newProfile: ProfileItem = {
      id: Date.now().toString(),
      name: nameInput,
      email: emailInput,
      role: roleInput,
      joinedDate: 'Today',
      avatarBg: roleInput === 'Admin' ? '#E0F2FE' : '#EDE9FE',
    };
    setProfiles(prev => [newProfile, ...prev]);
    setIsAddModalVisible(false);
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => dispatch(logout()) },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to delete your Admin account? This will erase your registration and log you out.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(deleteAccount({ email: loggedInEmail }));
          },
        },
      ]
    );
  };

  const handleSaveAdminDetails = () => {
    if (!adminName.trim() || !adminEmail.trim()) {
      Alert.alert('Error', 'Fields cannot be empty.');
      return;
    }


    dispatch(
      registerUser({
        email: adminEmail.trim(),
        password: currentUser?.password || '123456',
        role: currentUser?.role || 'ADMIN',
        fullName: adminName.trim(),
        avatarUri: currentUser?.avatarUri,
      })
    );


    if (adminEmail.trim().toLowerCase() !== emailKey) {
      dispatch(deleteAccount({ email: loggedInEmail }));
      dispatch(login({ email: adminEmail.trim(), role: currentUser?.role || 'ADMIN' }));
    }

    setIsAdminEditVisible(false);
  };


  if (viewState === 'profile') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={colors.primary} />


        <View style={[styles.bannerHeader, { paddingTop: insets.top + 12 }]}>

          <View style={styles.bannerTopRow}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.bannerBackBtn}>
              <Feather name="arrow-left" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.bannerTitle}>Profile</Text>
            <TouchableOpacity onPress={() => setIsAdminEditVisible(true)} style={styles.bannerEditIcon}>
              <Feather name="edit" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>


          <View style={styles.bannerProfileRow}>

            <TouchableOpacity activeOpacity={0.85} onPress={pickImage} style={styles.avatarContainer}>
              <View style={styles.avatarWrapper}>
                {currentUser?.avatarUri ? (
                  <Image
                    source={{ uri: currentUser.avatarUri }}
                    style={styles.avatarImageEl}
                    transition={200}
                  />
                ) : (
                  <Avatar.Text
                    size={76}
                    label={getInitials(adminName)}
                    style={styles.adminAvatar}
                    labelStyle={styles.adminAvatarLabel}
                  />
                )}
              </View>
              <View style={styles.avatarAdminBadge}>
                <Text style={styles.avatarAdminBadgeText}>Admin</Text>
              </View>
            </TouchableOpacity>


            <View style={styles.bannerInfoContent}>
              <Text style={styles.bannerName}>{adminName}</Text>
              <Text style={styles.bannerEmail}>{adminEmail}</Text>
            </View>
          </View>
        </View>


        <ScrollView contentContainerStyle={styles.menuListContent} showsVerticalScrollIndicator={false}>
          <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('AdminDashboardTab')} style={styles.menuRowItem}>
            <View style={styles.menuRowLeft}>
              <View style={styles.iconCircle}>
                <Feather name="monitor" size={20} color="#1E293B" />
              </View>
              <Text style={styles.menuRowTitle}>Admin Dashboard</Text>
            </View>
            <Feather name="chevron-right" size={20} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              setViewState('manage_users');
              setActiveTab('Users');
            }}
            style={styles.menuRowItem}
          >
            <View style={styles.menuRowLeft}>
              <View style={styles.iconCircle}>
                <Feather name="users" size={20} color="#1E293B" />
              </View>
              <Text style={styles.menuRowTitle}>Manage Users & Admins</Text>
            </View>
            <Feather name="chevron-right" size={20} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              setViewState('manage_users');
              setActiveTab('Roles & Permissions');
            }}
            style={styles.menuRowItem}
          >
            <View style={styles.menuRowLeft}>
              <View style={styles.iconCircle}>
                <Feather name="key" size={20} color="#1E293B" />
              </View>
              <Text style={styles.menuRowTitle}>Roles & Permissions</Text>
            </View>
            <Feather name="chevron-right" size={20} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('AdminOrdersTab')} style={styles.menuRowItem}>
            <View style={styles.menuRowLeft}>
              <View style={styles.iconCircle}>
                <Feather name="list" size={20} color="#1E293B" />
              </View>
              <Text style={styles.menuRowTitle}>My Orders History</Text>
            </View>
            <Feather name="chevron-right" size={20} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7} onPress={() => Alert.alert('Settings', 'System Settings are under development.')} style={styles.menuRowItem}>
            <View style={styles.menuRowLeft}>
              <View style={styles.iconCircle}>
                <Feather name="settings" size={20} color="#1E293B" />
              </View>
              <Text style={styles.menuRowTitle}>System Settings</Text>
            </View>
            <Feather name="chevron-right" size={20} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7} onPress={handleLogout} style={styles.menuRowItem}>
            <View style={styles.menuRowLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#FEE2E2' }]}>
                <Feather name="power" size={20} color="#EF4444" />
              </View>
              <Text style={[styles.menuRowTitle, { color: '#EF4444' }]}>Logout</Text>
            </View>
            <Feather name="chevron-right" size={20} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7} onPress={handleDeleteAccount} style={styles.menuRowItem}>
            <View style={styles.menuRowLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#FEE2E2' }]}>
                <Feather name="trash-2" size={20} color="#EF4444" />
              </View>
              <Text style={[styles.menuRowTitle, { color: '#EF4444' }]}>Delete Account</Text>
            </View>
            <Feather name="chevron-right" size={20} color="#94A3B8" />
          </TouchableOpacity>
        </ScrollView>


        <Modal visible={isAdminEditVisible} transparent animationType="slide">
          <View style={styles.modalBg}>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>Edit Admin Profile</Text>

              <Text style={styles.modalLabel}>Name</Text>
              <TextInput
                style={styles.modalInput}
                value={adminName}
                onChangeText={setAdminName}
                placeholder="Admin Name"
              />

              <Text style={styles.modalLabel}>Email</Text>
              <TextInput
                style={styles.modalInput}
                value={adminEmail}
                onChangeText={setAdminEmail}
                placeholder="Admin Email"
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <View style={styles.modalActions}>
                <TouchableOpacity onPress={() => setIsAdminEditVisible(false)} style={styles.modalCancelBtn}>
                  <Text style={styles.modalCancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleSaveAdminDetails} style={styles.modalSaveBtn}>
                  <Text style={styles.modalSaveText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    );
  }


  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />


      <View style={[styles.header, { paddingTop: insets.top + 12, paddingBottom: 12 }]}>
        <TouchableOpacity activeOpacity={0.7} onPress={() => setViewState('profile')} style={styles.headerIconBtn}>
          <Feather name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        {!isSearchActive ? (
          <Text style={styles.headerTitle}>Profile Management</Text>
        ) : (
          <TextInput
            style={styles.searchBarInput}
            placeholder="Search profiles..."
            placeholderTextColor="#C4B5FD"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
        )}

        <View style={styles.headerRight}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              setIsSearchActive(!isSearchActive);
              if (isSearchActive) setSearchQuery('');
            }}
            style={styles.headerIconBtn}
          >
            <Feather name={isSearchActive ? 'x' : 'search'} size={20} color="#FFFFFF" />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} style={styles.headerIconBtn}>
            <Feather name="more-vertical" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>


      <View style={styles.tabContainer}>
        {(['Users', 'Admins', 'Roles & Permissions'] as const).map(tab => {
          const isActive = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              activeOpacity={0.8}
              onPress={() => {
                setActiveTab(tab);
                setSearchQuery('');
              }}
              style={[
                styles.tabItem,
                tab === 'Roles & Permissions' ? { flex: 1.8 } : { flex: 1 }
              ]}
            >
              <Text
                style={[styles.tabText, isActive && styles.tabTextActive]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {tab}
              </Text>
              {isActive && <View style={styles.tabIndicator} />}
            </TouchableOpacity>
          );
        })}
      </View>


      {activeTab !== 'Roles & Permissions' ? (
        <FlatList
          data={filteredProfiles}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => {
            const isLastItem = index === filteredProfiles.length - 1;
            return (
              <View style={styles.profileCard}>
                <View style={styles.profileRow}>

                  <View style={[styles.avatarCircle, { backgroundColor: item.avatarBg }]}>
                    <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
                  </View>


                  <View style={styles.profileInfo}>
                    <View style={styles.nameRow}>
                      <Text style={styles.profileName}>{item.name}</Text>
                      <View style={[
                        styles.badge,
                        item.role === 'Admin' ? styles.adminBadge : styles.userBadge
                      ]}>
                        <Text style={[
                          styles.badgeText,
                          item.role === 'Admin' ? styles.adminBadgeText : styles.userBadgeText
                        ]}>
                          {item.role}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.profileEmail}>{item.email}</Text>
                    <View style={styles.joinedRow}>
                      <Feather name="calendar" size={12} color="#64748B" style={{ marginRight: 4 }} />
                      <Text style={styles.joinedText}>Joined {item.joinedDate}</Text>
                    </View>
                  </View>


                  {isLastItem ? (
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => handleDeleteClick(item)}
                      style={styles.deleteActionBtn}
                    >
                      <Feather name="trash-2" size={16} color="#EF4444" />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => handleEditClick(item)}
                      style={styles.editActionBtn}
                    >
                      <Feather name="edit-2" size={16} color={colors.primary} />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            );
          }}
          ListFooterComponent={
            filteredProfiles.length > 0 ? (
              /* Pagination Controls */
              <View style={styles.paginationRow}>
                <TouchableOpacity style={styles.pageArrow}>
                  <Feather name="chevron-left" size={18} color="#64748B" />
                </TouchableOpacity>
                {[1, 2, 3, 4, 5].map(pageNum => {
                  const isCurrent = activePage === pageNum;
                  return (
                    <TouchableOpacity
                      key={pageNum}
                      onPress={() => setActivePage(pageNum)}
                      style={[styles.pageNumBtn, isCurrent && styles.pageNumBtnActive]}
                    >
                      <Text style={[styles.pageNumText, isCurrent && styles.pageNumTextActive]}>
                        {pageNum}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
                <TouchableOpacity style={styles.pageArrow}>
                  <Feather name="chevron-right" size={18} color="#64748B" />
                </TouchableOpacity>
              </View>
            ) : null
          }
        />
      ) : (
        /* Roles & Permissions list rendering */
        <ScrollView contentContainerStyle={styles.listContainer}>
          {roles.map(role => (
            <View key={role.id} style={styles.profileCard}>
              <View style={styles.profileRow}>
                <View style={[styles.avatarCircle, { backgroundColor: '#F1F5F9' }]}>
                  <Feather name="shield" size={20} color={colors.primary} />
                </View>
                <View style={styles.profileInfo}>
                  <Text style={styles.profileName}>{role.name}</Text>
                  <Text style={styles.profileEmail} numberOfLines={2}>{role.description}</Text>
                  <View style={styles.joinedRow}>
                    <Feather name="users" size={12} color="#64748B" style={{ marginRight: 4 }} />
                    <Text style={styles.joinedText}>{role.usersCount} users assigned</Text>
                  </View>
                </View>
                <TouchableOpacity activeOpacity={0.7} style={styles.editActionBtn}>
                  <Feather name="edit-2" size={16} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
      )}


      {activeTab !== 'Roles & Permissions' && (
        <TouchableOpacity activeOpacity={0.8} onPress={handleAddClick} style={styles.fabBtn}>
          <Feather name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      )}


      <Modal visible={isEditModalVisible} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Edit Profile Info</Text>

            <Text style={styles.modalLabel}>Name</Text>
            <TextInput
              style={styles.modalInput}
              value={nameInput}
              onChangeText={setNameInput}
              placeholder="User full name"
            />

            <Text style={styles.modalLabel}>Email</Text>
            <TextInput
              style={styles.modalInput}
              value={emailInput}
              onChangeText={setEmailInput}
              placeholder="Email address"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <View style={styles.modalActions}>
              <TouchableOpacity onPress={() => setIsEditModalVisible(false)} style={styles.modalCancelBtn}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleSaveEdit} style={styles.modalSaveBtn}>
                <Text style={styles.modalSaveText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>


      <Modal visible={isAddModalVisible} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Add New {activeTab === 'Admins' ? 'Admin' : 'User'}</Text>

            <Text style={styles.modalLabel}>Name</Text>
            <TextInput
              style={styles.modalInput}
              value={nameInput}
              onChangeText={setNameInput}
              placeholder="Enter full name"
            />

            <Text style={styles.modalLabel}>Email</Text>
            <TextInput
              style={styles.modalInput}
              value={emailInput}
              onChangeText={setEmailInput}
              placeholder="Enter email address"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <View style={styles.modalActions}>
              <TouchableOpacity onPress={() => setIsAddModalVisible(false)} style={styles.modalCancelBtn}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleSaveAdd} style={styles.modalSaveBtn}>
                <Text style={styles.modalSaveText}>Add Profile</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  bannerHeader: {
    backgroundColor: colors.primary,
    paddingBottom: 28,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  bannerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  bannerBackBtn: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  bannerEditIcon: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  bannerProfileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  avatarContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    width: 82,
    height: 86,
    flexShrink: 0,
  },
  avatarWrapper: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarImageEl: {
    width: '100%',
    height: '100%',
  },
  adminAvatar: {
    backgroundColor: '#FFFFFF',
  },
  adminAvatarLabel: {
    color: colors.primary,
    fontWeight: '800',
    fontSize: 26,
  },
  avatarAdminBadge: {
    position: 'absolute',
    bottom: 2,
    alignSelf: 'center',
    backgroundColor: '#1E293B',
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 8,
    zIndex: 10,
  },
  avatarAdminBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  bannerInfoContent: {
    marginLeft: 18,
    flex: 1,
  },
  bannerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  bannerEmail: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 3,
    marginBottom: 10,
  },
  editProfileBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 22,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  editProfileBtnText: {
    color: '#1E293B',
    fontSize: 12,
    fontWeight: 'bold',
  },

  menuListContent: {
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  menuRowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  menuRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  menuRowTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },

  header: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1,
    marginLeft: 8,
  },
  searchBarInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
    color: '#FFFFFF',
    marginLeft: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.4)',
    paddingVertical: 0,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  headerIconBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderColor: '#E2E8F0',
  },
  tabItem: {
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  tabText: {
    fontSize: 13.5,
    color: '#64748B',
    fontWeight: '600',
  },
  tabTextActive: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    height: 3,
    left: '20%',
    right: '20%',
    backgroundColor: colors.primary,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  listContainer: {
    padding: 16,
    paddingBottom: 80,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 14,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  profileName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  userBadge: {
    backgroundColor: '#EEF2FF',
  },
  adminBadge: {
    backgroundColor: '#E0F2FE',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  userBadgeText: {
    color: colors.primary,
  },
  adminBadgeText: {
    color: '#0284C7',
  },
  profileEmail: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  joinedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  joinedText: {
    fontSize: 11,
    color: '#64748B',
  },
  editActionBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#F5F3FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteActionBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabBtn: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  paginationRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    gap: 8,
  },
  pageArrow: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageNumBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageNumBtnActive: {
    backgroundColor: colors.primary,
  },
  pageNumText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  pageNumTextActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 20,
  },
  modalLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 6,
  },
  modalInput: {
    height: 46,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 8,
  },
  modalCancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  modalCancelText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  modalSaveBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  modalSaveText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default AdminProfile;
